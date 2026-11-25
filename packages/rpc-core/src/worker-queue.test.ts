import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { getEventListeners } from "node:events";
import { describe, expect, it } from "vitest";
import { WorkerPool } from "./workers/worker-pool";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const outcome = <T>(promise: Promise<T>) => promise.then((value) => ({ value }), (error: unknown) => ({ error }));
const promptly = (promise: Promise<unknown>) => Promise.race([promise, sleep(150).then(() => ({ pending: true }))]);
async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "crpc-worker-queue-"));
  const module = path.join(root, "run.mjs");
  await fs.writeFile(module, `export async function run(data, context) {
    const state = context.state;
    if (data.block) { Atomics.add(state, 0, 1); Atomics.wait(state, 1, 0, 5000); }
    Atomics.add(state, 2, 1);
    return data.id;
  }`);
  const state = new Int32Array(new SharedArrayBuffer(12));
  return { root, module, state, release: () => { Atomics.store(state, 1, 1); Atomics.notify(state, 1); } };
}
describe("RES-01 bounded worker scheduling", () => {
  it("bounds waiting tasks, retains FIFO, and rejects excess without running it", async () => {
    const f = await fixture(); const pool = new WorkerPool(1, 1);
    try {
      const first = outcome(pool.run(f.module, { id: 1, block: true }, { state: f.state }));
      await expect.poll(() => Atomics.load(f.state, 0)).toBe(1);
      const queued = outcome(pool.run(f.module, { id: 2 }, { state: f.state }));
      const excess = outcome(pool.run(f.module, { id: 3 }, { state: f.state }));
      expect(await promptly(excess)).toMatchObject({ error: { code: "queue_full" } });
      f.release(); expect(await first).toEqual({ value: 1 }); expect(await queued).toEqual({ value: 2 });
      expect(Atomics.load(f.state, 2)).toBe(2);
    } finally { f.release(); await pool.terminate(); await fs.rm(f.root, { recursive: true, force: true }); }
  });
  it("removes canceled queued tasks immediately and releases their listeners and capacity", async () => {
    const f = await fixture(); const pool = new WorkerPool(1, 1); const controller = new AbortController();
    try {
      const first = outcome(pool.run(f.module, { id: 1, block: true }, { state: f.state }));
      await expect.poll(() => Atomics.load(f.state, 0)).toBe(1);
      const canceled = outcome(pool.run(f.module, { id: 2 }, { state: f.state }, undefined, controller.signal));
      controller.abort(); expect(await promptly(canceled)).toMatchObject({ error: {} });
      expect(getEventListeners(controller.signal, "abort")).toHaveLength(0);
      const next = outcome(pool.run(f.module, { id: 3 }, { state: f.state }));
      f.release(); expect(await first).toEqual({ value: 1 }); expect(await next).toEqual({ value: 3 });
      expect(Atomics.load(f.state, 2)).toBe(2);
    } finally { f.release(); await pool.terminate(); await fs.rm(f.root, { recursive: true, force: true }); }
  });
  it("retires an active canceled worker, then serves a new task without stale settlement", async () => {
    const f = await fixture(); const pool = new WorkerPool(1, 0); const controller = new AbortController();
    try {
      const canceled = outcome(pool.run(f.module, { id: 1, block: true }, { state: f.state }, undefined, controller.signal));
      await expect.poll(() => Atomics.load(f.state, 0)).toBe(1);
      controller.abort(); expect(await promptly(canceled)).toMatchObject({ error: {} });
      expect(getEventListeners(controller.signal, "abort")).toHaveLength(0);
      expect(await pool.run(f.module, { id: 2 }, { state: f.state })).toBe(2);
      expect(Atomics.load(f.state, 2)).toBe(1);
    } finally { f.release(); await pool.terminate(); await fs.rm(f.root, { recursive: true, force: true }); }
  });
  it("uses a finite default queue of 1000", async () => {
    const f = await fixture(); const pool = new WorkerPool(1);
    try {
      const first = outcome(pool.run(f.module, { id: 0, block: true }, { state: f.state }));
      await expect.poll(() => Atomics.load(f.state, 0)).toBe(1);
      for (let id = 1; id <= 1000; id++) void outcome(pool.run(f.module, { id }, { state: f.state }));
      expect(await promptly(outcome(pool.run(f.module, { id: 1001 }, { state: f.state })))).toMatchObject({ error: { code: "queue_full" } });
      f.release(); await first;
    } finally { f.release(); await pool.terminate(); await fs.rm(f.root, { recursive: true, force: true }); }
  });
  it.each([-1, NaN, Infinity])("rejects invalid queue bounds: %s", (limit) => {
    expect(() => new WorkerPool(1, limit)).toThrow(/queue/i);
  });
});
