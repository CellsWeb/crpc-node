import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CoreRPC } from "./core-rpc";
import { getGlobalWorkerPool, shutdownGlobalWorkerPool } from "./workers/worker-pool";

const originalQueue = process.env.API_WORKER_MAX_QUEUE_SIZE;
const originalTimeout = process.env.API_REQUEST_TIMEOUT_MS;
const originalTmp = process.env.UPLOAD_TMP_DIR;
const roots: string[] = [];
const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
afterEach(async () => {
  await shutdownGlobalWorkerPool();
  for (const [name, value] of [["API_WORKER_MAX_QUEUE_SIZE", originalQueue], ["API_REQUEST_TIMEOUT_MS", originalTimeout], ["UPLOAD_TMP_DIR", originalTmp]]) {
    if (value === undefined) delete process.env[name!]; else process.env[name!] = value;
  }
  await Promise.all(roots.splice(0).map(root => fs.rm(root, { recursive: true, force: true })));
});
async function fixture(worker: string, contentType = "application/json") {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "crpc-worker-http-")); roots.push(root);
  const dir = path.join(root, "functions", "jobs", "run"); await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(root, "package.json"), '{"type":"module"}');
  await fs.writeFile(path.join(dir, "run.js"), `export const worker = true; export const contentType = ${JSON.stringify(contentType)}; ${worker}`);
  return { root, app: new CoreRPC({ functionsDir: path.join(root, "functions"), middlewaresDir: path.join(root, "missing") }) };
}
describe("RES-01/02 worker HTTP integration", () => {
  it.each([false, true])("returns a structured queue_full error with HTTP200 by default, mapped503=%s", async (mapped) => {
    process.env.API_WORKER_MAX_QUEUE_SIZE = "0";
    const f = await fixture('export async function run() { await new Promise(r => setTimeout(r, 3000)); return "ok"; }');
    // Public execute/Fetch options preserve the existing opt-in status mode.
    const app = new CoreRPC({ functionsDir: path.join(f.root, "functions"), middlewaresDir: path.join(f.root, "missing"), useHttpStatusCodes: mapped });
    const requests = Array.from({ length: 9 }, () => app.fetch(new Request("http://localhost/rpc", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ namespace: "jobs", functionName: "run", data: {} }) })).then(async response => ({ status: response.status, body: await response.json() })));
    try {
      const result = await Promise.race(requests.map(request => request.then(result => result.body.code === "queue_full" ? result : new Promise<never>(() => {}))));
      expect(result).toMatchObject({ status: mapped ? 503 : 200, body: { status: "error", code: "queue_full" } });
    } finally { await app.close(); await Promise.allSettled(requests); }
  });
  it("removes a canceled queued upload before it can run and releases its temporary file", async () => {
    process.env.API_WORKER_MAX_QUEUE_SIZE = "1000"; process.env.API_REQUEST_TIMEOUT_MS = "0";
    const f = await fixture('export async function run(data, context) { Atomics.add(context.rpcState, 0, 1); return [...await data.file.toBuffer()]; }', "multipart/form-data");
    const tmp = path.join(f.root, "uploads"); process.env.UPLOAD_TMP_DIR = tmp;
    const blocker = path.join(f.root, "blocker.mjs");
    await fs.writeFile(blocker, 'export function run(_,ctx) { Atomics.add(ctx.state,0,1); Atomics.wait(ctx.state,1,0,5000); return true; }');
    const state = new Int32Array(new SharedArrayBuffer(8)); const rpcState = new Int32Array(new SharedArrayBuffer(4));
    const registry = await f.app.getRegistry();
    registry.middlewares.set("testState", { name: "testState", filePath: "/fixture", run: async (_, ctx) => ({ ...ctx, rpcState }) });
    registry.functions.get("jobs.run")!.middlewares = [{ name: "testState" }];
    const pool = getGlobalWorkerPool(); const blocks = Array.from({ length: 8 }, () => pool.run(blocker, {}, { state }).catch(error => error));
    const controller = new AbortController();
    try {
      await expect.poll(() => Atomics.load(state, 0)).toBeGreaterThan(0);
      const body = new FormData(); body.set("namespace", "jobs"); body.set("functionName", "run"); body.set("file", new Blob(["must not run"]), "queued.bin");
      const response = f.app.fetch(new Request("http://localhost/rpc", { method: "POST", body, signal: controller.signal }));
      await expect.poll(async () => { try { return (await fs.readdir(tmp)).length; } catch { return 0; } }).toBe(1);
      await sleep(20); controller.abort();
      expect(await (await response).json()).toMatchObject({ status: "error" });
      await expect.poll(async () => (await fs.readdir(tmp)).length).toBe(0);
      Atomics.store(state, 1, 1); Atomics.notify(state, 1); await Promise.all(blocks); await sleep(100);
      expect(Atomics.load(rpcState, 0)).toBe(0);
    } finally { Atomics.store(state, 1, 1); Atomics.notify(state, 1); await f.app.close(); await Promise.allSettled(blocks); }
  });
  it("unlinks an active canceled worker's upload only after its thread has exited", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "0";
    const f = await fixture(`export async function run(data, context) {
      await data.file.toBuffer();
      Atomics.store(context.rpcState, 0, 1);
      Atomics.wait(context.rpcState, 1, 0, 5000);
      return true;
    }`, "multipart/form-data");
    const tmp = path.join(f.root, "uploads"); process.env.UPLOAD_TMP_DIR = tmp;
    const rpcState = new Int32Array(new SharedArrayBuffer(8));
    const registry = await f.app.getRegistry();
    registry.middlewares.set("testState", { name: "testState", filePath: "/fixture", run: async (_, ctx) => ({ ...ctx, rpcState }) });
    registry.functions.get("jobs.run")!.middlewares = [{ name: "testState" }];
    const pool = getGlobalWorkerPool();
    const controller = new AbortController();
    const originalUnlink = fs.unlink;
    const threadIdsAtUnlink: number[] = [];
    let active: { threadId: number } | undefined;
    const spy = vi.spyOn(fs, "unlink").mockImplementation(async target => {
      if (String(target).startsWith(tmp + path.sep)) threadIdsAtUnlink.push(active?.threadId ?? -2);
      return originalUnlink(target);
    });
    try {
      const body = new FormData(); body.set("namespace", "jobs"); body.set("functionName", "run");
      body.set("file", new Blob(["owned until exit"]), "active.bin");
      const response = f.app.fetch(new Request("http://localhost/rpc", { method: "POST", body, signal: controller.signal }));
      await expect.poll(() => Atomics.load(rpcState, 0)).toBe(1);
      // Observe the real worker, without substituting termination or file I/O.
      active = (pool as unknown as { activeTasks: Map<{ threadId: number }, unknown> }).activeTasks.keys().next().value;
      expect(active?.threadId).toBeGreaterThan(0);
      expect(await fs.readdir(tmp)).toHaveLength(1);
      controller.abort();
      expect(await (await response).json()).toMatchObject({ status: "error", code: "internal_error" });
      await expect.poll(() => threadIdsAtUnlink.length).toBe(1);
      expect(threadIdsAtUnlink).toEqual([-1]);
      await expect.poll(async () => (await fs.readdir(tmp)).length).toBe(0);
      expect(Atomics.load(rpcState, 0)).toBe(1);
    } finally {
      controller.abort(); Atomics.store(rpcState, 1, 1); Atomics.notify(rpcState, 1);
      await f.app.close(); spy.mockRestore();
    }
  });

});
