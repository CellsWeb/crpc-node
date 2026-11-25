import { Worker } from "node:worker_threads";
import os from "node:os";
import { createId } from "@paralleldrive/cuid2";
import { AppError, ErrorCode } from "../errors";
import { UploadedFile } from "../uploads/types";
import { abortError } from "../utils/abort";

export type WorkerTransferList = Parameters<Worker["postMessage"]>[1];

export interface WorkerTask {
  id: string;
  filePath: string;
  input: unknown;
  context: Record<string, unknown>;
  resolve: (value: unknown) => void;
  reject: (reason: unknown) => void;
  transferList?: WorkerTransferList;
}

const WORKER_SCRIPT = `
const { parentPort } = require("node:worker_threads");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const fsPromises = require("node:fs/promises");

const moduleCache = new Map();

function rehydrateFiles(val, trustedPaths, location = []) {
  if (!val || typeof val !== "object") return val;
  if (val instanceof Date || val instanceof RegExp) return val;
  if (Buffer.isBuffer(val) || ArrayBuffer.isView(val)) return val;
  if (Array.isArray(val)) return val.map((item, index) => rehydrateFiles(item, trustedPaths, [...location, index]));
  if (trustedPaths.has(JSON.stringify(location))) {
    return {
      ...val,
      createReadStream: () => fs.createReadStream(val.path),
      toBuffer: () => fsPromises.readFile(val.path),
      toBlob: async () => {
        const buf = await fsPromises.readFile(val.path);
        return new Blob([new Uint8Array(buf)], { type: val.mimeType });
      },
    };
  }
  const clean = {};
  for (const [k, v] of Object.entries(val)) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    clean[k] = rehydrateFiles(v, trustedPaths, [...location, k]);
  }
  return clean;
}

async function getModule(filePath) {
  let mod = moduleCache.get(filePath);
  if (!mod) {
    const href = pathToFileURL(filePath).href;
    mod = await import(href);
    moduleCache.set(filePath, mod);
  }
  return mod;
}

parentPort.on("message", async (task) => {
  try {
    const mod = await getModule(task.filePath);
    const runFn = mod.run ?? mod.default?.run ?? mod.default;
    if (typeof runFn !== "function") {
      throw new Error("Function at " + task.filePath + " does not export a run function");
    }
    const input = rehydrateFiles(task.input, new Set(task.uploadPaths.map(p => JSON.stringify(p))));
    const result = await runFn(input, task.context);
    parentPort.postMessage({ id: task.id, status: "ok", result });
  } catch (err) {
    const isObj = err !== null && typeof err === "object";
    const message = isObj && "message" in err ? String(err.message) : String(err);
    const code = isObj && "code" in err ? err.code : "internal_error";
    const details = isObj && "details" in err ? err.details : undefined;
    const stack = isObj && "stack" in err ? err.stack : undefined;

    parentPort.postMessage({
      id: task.id,
      status: "error",
      message,
      code,
      details,
      stack,
    });
  }
});
`;

// File authority travels outside user input. Structured clone drops prototypes,
// so only the parent can identify framework-created UploadedFile instances.
function uploadPaths(input: unknown): (string | number)[][] {
  const paths: (string | number)[][] = [];
  const ancestors = new WeakSet<object>();
  const visit = (value: unknown, location: (string | number)[]): void => {
    if (value instanceof UploadedFile) { paths.push(location); return; }
    if (!value || typeof value !== "object" || ancestors.has(value) || ArrayBuffer.isView(value) || value instanceof Date || value instanceof RegExp) return;
    ancestors.add(value);
    if (Array.isArray(value)) value.forEach((item, index) => visit(item, [...location, index]));
    else for (const [key, item] of Object.entries(value)) visit(item, [...location, key]);
    ancestors.delete(value);
  };
  visit(input, []);
  return paths;
}

type ScheduledTask = WorkerTask & { signal?: AbortSignal; onAbort?: () => void; settled: boolean };

export class WorkerPool {
  private workers: Worker[] = [];
  private idleWorkers: Worker[] = [];
  private taskQueue: ScheduledTask[] = [];
  private activeTasks = new Map<Worker, ScheduledTask>();
  private retiring = new Map<Worker, Promise<void>>();
  private size: number;
  private maxQueueSize: number;
  private isTerminated = false;

  constructor(size?: number, maxQueueSize?: number) {
    const cpus = os.cpus().length || 4;
    this.size = size ?? Math.max(2, Math.min(cpus - 1, 8));
    this.maxQueueSize = maxQueueSize ?? (process.env.API_WORKER_MAX_QUEUE_SIZE?.trim() ? Number(process.env.API_WORKER_MAX_QUEUE_SIZE) : 1000);
    if (!Number.isSafeInteger(this.size) || this.size < 1) throw new Error("Worker size must be a positive integer");
    if (!Number.isSafeInteger(this.maxQueueSize) || this.maxQueueSize < 0) throw new Error("Worker queue size must be a finite nonnegative integer");
  }

  private settle(task: ScheduledTask, kind: "resolve" | "reject", value: unknown): void {
    if (task.settled) return;
    task.settled = true;
    if (task.onAbort) task.signal?.removeEventListener("abort", task.onAbort);
    if (kind === "resolve") task.resolve(value); else task.reject(value);
  }

  private initWorker(): Worker {
    const worker = new Worker(WORKER_SCRIPT, { eval: true, execArgv: process.execArgv });
    worker.on("message", (msg: { id: string; status: "ok" | "error"; result?: unknown; message?: string; code?: string; details?: unknown }) => {
      if (this.retiring.has(worker)) return;
      const task = this.activeTasks.get(worker);
      if (!task || task.id !== msg.id) return;
      this.activeTasks.delete(worker);
      if (msg.status === "ok") this.settle(task, "resolve", msg.result);
      else this.settle(task, "reject", new AppError((msg.code as ErrorCode) || ErrorCode.INTERNAL_ERROR, msg.message ?? "Worker execution failed", msg.details));
      if (!this.isTerminated) { this.idleWorkers.push(worker); this.dispatchNext(); }
    });
    worker.on("error", (error: Error) => {
      void this.retireWorker(worker, new AppError(ErrorCode.INTERNAL_ERROR, `Worker error during execution: ${error.message}`));
    });
    worker.on("exit", (code) => {
      if (!this.retiring.has(worker) && this.workers.includes(worker)) {
        void this.retireWorker(worker, new AppError(ErrorCode.INTERNAL_ERROR, `Worker thread exited unexpectedly with code ${code}`));
      }
    });
    return worker;
  }

  // Retain the slot until exit. A rejected task must no longer be accessing its
  // uploads, and late error/exit events must never replace the same worker twice.
  private retireWorker(worker: Worker, reason: unknown): Promise<void> {
    const existing = this.retiring.get(worker); if (existing) return existing;
    const task = this.activeTasks.get(worker);
    this.activeTasks.delete(worker);
    this.idleWorkers = this.idleWorkers.filter((candidate) => candidate !== worker);
    const stopped = worker.terminate().then(() => undefined, () => undefined).then(() => {
      this.workers = this.workers.filter((candidate) => candidate !== worker);
      this.retiring.delete(worker);
      if (task) this.settle(task, "reject", reason);
      if (!this.isTerminated) {
        try { this.ensureWorkers(); this.dispatchNext(); }
        catch (error) {
          for (const queued of this.taskQueue) this.settle(queued, "reject", error);
          this.taskQueue = [];
        }
      }
    });
    this.retiring.set(worker, stopped);
    return stopped;
  }

  private ensureWorkers(): void {
    while (!this.isTerminated && this.workers.length < this.size) {
      const worker = this.initWorker(); this.workers.push(worker); this.idleWorkers.push(worker);
    }
  }

  private cancelTask(task: ScheduledTask): void {
    if (task.settled || !task.signal) return;
    const reason = abortError(task.signal);
    const index = this.taskQueue.indexOf(task);
    if (index >= 0) { this.taskQueue.splice(index, 1); this.settle(task, "reject", reason); return; }
    for (const [worker, active] of this.activeTasks) {
      if (active === task) { void this.retireWorker(worker, reason); return; }
    }
    this.settle(task, "reject", reason);
  }

  private dispatchNext(): void {
    while (!this.isTerminated && this.taskQueue.length && this.idleWorkers.length) {
      const task = this.taskQueue.shift()!;
      if (task.signal?.aborted) { this.settle(task, "reject", abortError(task.signal)); continue; }
      const worker = this.idleWorkers.shift()!; this.activeTasks.set(worker, task);
      try {
        const payload = { id: task.id, filePath: task.filePath, input: task.input, context: task.context, uploadPaths: uploadPaths(task.input) };
        if (task.transferList?.length) worker.postMessage(payload, task.transferList); else worker.postMessage(payload);
      } catch (error) {
        this.activeTasks.delete(worker); this.idleWorkers.push(worker);
        this.settle(task, "reject", new AppError(ErrorCode.INTERNAL_ERROR, `Failed to post message to worker: ${(error as Error)?.message ?? String(error)}`));
      }
    }
  }

  public async run<T = unknown>(filePath: string, input: unknown, context: Record<string, unknown>, transferList?: WorkerTransferList, signal?: AbortSignal): Promise<T> {
    if (signal?.aborted) throw abortError(signal);
    if (this.isTerminated) throw new AppError(ErrorCode.INTERNAL_ERROR, "Worker pool has been terminated");
    this.ensureWorkers();
    if (!this.idleWorkers.length && this.taskQueue.length >= this.maxQueueSize) throw new AppError(ErrorCode.QUEUE_FULL, "Worker queue is full");
    return new Promise<T>((resolve, reject) => {
      const task: ScheduledTask = { id: createId(), filePath, input, context, resolve: resolve as (value: unknown) => void, reject, transferList, signal, settled: false };
      if (signal) {
        task.onAbort = () => this.cancelTask(task);
        signal.addEventListener("abort", task.onAbort, { once: true });
        if (signal.aborted) { this.cancelTask(task); return; }
      }
      this.taskQueue.push(task); this.dispatchNext();
    });
  }

  public async terminate(): Promise<void> {
    this.isTerminated = true;
    for (const task of this.taskQueue) this.settle(task, "reject", new AppError(ErrorCode.INTERNAL_ERROR, "Worker pool terminated before task could run"));
    this.taskQueue = [];
    await Promise.all(this.workers.map((worker) => this.retireWorker(worker, new AppError(ErrorCode.INTERNAL_ERROR, "Worker pool terminated during task execution"))));
    this.workers = []; this.idleWorkers = [];
  }
}

let globalWorkerPool: WorkerPool | null = null;

export function getGlobalWorkerPool(): WorkerPool {
  if (!globalWorkerPool) {
    globalWorkerPool = new WorkerPool();
  }
  return globalWorkerPool;
}

export async function shutdownGlobalWorkerPool(): Promise<void> {
  if (globalWorkerPool) {
    await globalWorkerPool.terminate();
    globalWorkerPool = null;
  }
}
