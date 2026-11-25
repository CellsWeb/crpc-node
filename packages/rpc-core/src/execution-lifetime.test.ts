import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { once } from "node:events";
import { afterEach, describe, expect, it, vi } from "vitest";
import nativeFs from "node:fs";
import { getEventListeners } from "node:events";
import { CoreRPC } from "./core-rpc";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const roots: string[] = [];
const originalTimeout = process.env.API_REQUEST_TIMEOUT_MS;
afterEach(async () => {
  if (originalTimeout === undefined) delete process.env.API_REQUEST_TIMEOUT_MS; else process.env.API_REQUEST_TIMEOUT_MS = originalTimeout;
  await Promise.all(roots.splice(0).map((root) => fs.rm(root, { recursive: true, force: true })));
});
async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "crpc-execution-life-")); roots.push(root);
  const dir = path.join(root, "functions", "files", "read"); await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(root, "package.json"), '{"type":"module"}');
  const marker = path.join(root, "finished.json");
  await fs.writeFile(path.join(dir, "run.js"), `import fs from 'node:fs/promises';
    export const contentType = 'multipart/form-data';
    export async function run(data, context) {
      await new Promise(resolve => setTimeout(resolve, 180));
      let result; try { result = { bytes: [...await data.file.toBuffer()], aborted: context.signal?.aborted === true, path: data.file.path }; }
      catch(error) { result = { code: error.code, aborted: context.signal?.aborted === true, path: data.file.path }; }
      await fs.writeFile(${JSON.stringify(marker)}, JSON.stringify(result));
      return result;
    }`);
  return { root, marker, app: new CoreRPC({ functionsDir: path.join(root, "functions"), middlewaresDir: path.join(root, "missing") }) };
}
function form() { const data = new FormData(); data.set("namespace", "files"); data.set("functionName", "read"); data.set("file", new Blob([new Uint8Array([0, 255, 13, 10, 128])]), "bytes.bin"); return data; }
async function finished(marker: string) {
  await expect.poll(async () => { try { return (await fs.readFile(marker, "utf8")).length > 0; } catch { return false; } }).toBe(true);
  return JSON.parse(await fs.readFile(marker, "utf8"));
}
describe("RES-02 cancellation and upload ownership", () => {
  it.each(["fetch", "native"])("retains uploads until noncooperative %s handlers settle after a timeout", async (transport) => {
    process.env.API_REQUEST_TIMEOUT_MS = "60";
    const { app, marker } = await fixture(); let server: http.Server | undefined;
    try {
      let response: Response;
      if (transport === "native") {
        server = http.createServer(await app.createHandler()); server.listen(0, "127.0.0.1"); await once(server, "listening");
        const address = server.address(); if (!address || typeof address === "string") throw new Error("expected address");
        response = await fetch(`http://127.0.0.1:${address.port}/rpc`, { method: "POST", body: form() });
      } else response = await app.fetch(new Request("http://localhost/rpc", { method: "POST", body: form() }));
      expect(response.status).toBe(200); expect(await response.json()).toMatchObject({ status: "error", code: "timeout" });
      const result = await finished(marker);
      expect(result).toMatchObject({ bytes: [0, 255, 13, 10, 128], aborted: true });
      await expect.poll(async () => { try { await fs.access(result.path); return false; } catch { return true; } }).toBe(true);
    } finally { await sleep(220); server?.closeAllConnections(); if (server) await new Promise<void>(resolve => server!.close(() => resolve())); await app.close(); }
  });
  it("returns promptly on Fetch cancellation but does not unlink a running handler's file", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "0"; const { app, marker } = await fixture(); const controller = new AbortController();
    try {
      const response = app.fetch(new Request("http://localhost/rpc", { method: "POST", body: form(), signal: controller.signal }));
      await sleep(30); controller.abort();
      const outcome = await Promise.race([response.then(async (r) => r.json()), sleep(80).then(() => ({ pending: true }))]);
      expect(outcome).toMatchObject({ status: "error", code: "internal_error" });
      const result = await finished(marker); expect(result).toMatchObject({ bytes: [0, 255, 13, 10, 128], aborted: true });
      await expect.poll(async () => { try { await fs.access(result.path); return false; } catch { return true; } }).toBe(true);
    } finally { await sleep(220); await app.close(); }
  });
  it("signals in-memory handler deadlines without changing local file ownership", async () => {
    const { app, root, marker } = await fixture();
    const { UploadedFile } = await import("./uploads/types"); const filePath = path.join(root, "owned.bin"); await fs.writeFile(filePath, Buffer.from([0, 255, 13, 10, 128]));
    try {
      expect(await app.execute("files.read", { file: new UploadedFile({ path: filePath, filename: "owned.bin", byteLength: 5 }) }, { timeoutMs: 30 })).toMatchObject({ status: "error", code: "timeout" });
      expect(await finished(marker)).toMatchObject({ bytes: [0, 255, 13, 10, 128], aborted: true });
      expect(await fs.readFile(filePath)).toEqual(Buffer.from([0, 255, 13, 10, 128]));
    } finally { await sleep(220); await app.close(); }
  });
  it("never consumes a pre-aborted Fetch request", async () => {
    const { app } = await fixture(); const controller = new AbortController(); controller.abort();
    let read = 0, canceled = false;
    const body = new ReadableStream<Uint8Array>({ pull(output) { read++; output.enqueue(new Uint8Array(64)); }, cancel() { canceled = true; } }, { highWaterMark: 0 });
    try {
      const response = await app.fetch(new Request("http://localhost/rpc", { method: "POST", body, headers: { "content-type": "application/json" }, signal: controller.signal, duplex: "half" } as RequestInit));
      expect(await response.json()).toMatchObject({ status: "error", code: "internal_error" });
      expect(read).toBe(0); expect(canceled).toBe(true);
      expect(getEventListeners(controller.signal, "abort")).toHaveLength(0);
    } finally { await app.close(); }
  });
  it("handles native disconnect after a completed upload without deleting an active handler's file", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "0"; const { app, marker } = await fixture();
    const server = http.createServer(await app.createHandler()); server.listen(0, "127.0.0.1"); await once(server, "listening");
    const address = server.address(); if (!address || typeof address === "string") throw new Error("expected address");
    const requestBody = new Request("http://localhost", { method: "POST", body: form() });
    const bytes = Buffer.from(await requestBody.arrayBuffer());
    const request = http.request({ host: "127.0.0.1", port: address.port, path: "/rpc", method: "POST", headers: { "content-type": requestBody.headers.get("content-type")!, "content-length": bytes.length } });
    request.on("error", () => {});
    try {
      request.end(bytes); await sleep(50); request.destroy();
      const result = await finished(marker); expect(result).toMatchObject({ bytes: [0, 255, 13, 10, 128], aborted: true });
      await expect.poll(async () => { try { await fs.access(result.path); return false; } catch { return true; } }).toBe(true);
    } finally { request.destroy(); await sleep(220); server.closeAllConnections(); await new Promise<void>(r => server.close(() => r())); await app.close(); }
  });
  it("defers parser-owned file cleanup when cancellation interrupts an outstanding write", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "0"; const { app, root, marker } = await fixture(); const controller = new AbortController();
    const tmp = path.join(root, "uploads"); const old = process.env.UPLOAD_TMP_DIR; process.env.UPLOAD_TMP_DIR = tmp;
    let writing!: () => void, release!: () => void;
    let didWrite!: () => void;
    const started = new Promise<void>(r => writing = r), blocked = new Promise<void>(r => release = r);
    const written = new Promise<void>(r => didWrite = r);
    const originalWrite = nativeFs.promises.writeFile;
    const spy = vi.spyOn(nativeFs.promises, "writeFile").mockImplementation(async (...args) => {
      if (String(args[0]).startsWith(tmp + path.sep)) { writing(); await blocked; try { return await originalWrite(...args); } finally { didWrite(); } }
      return originalWrite(...args);
    });
    try {
      const response = app.fetch(new Request("http://localhost/rpc", { method: "POST", body: form(), signal: controller.signal }));
      await started; controller.abort();
      expect(await Promise.race([response.then(r => r.json()), sleep(100).then(() => ({ pending: true }))])).toMatchObject({ status: "error" });
      release();
      await written;
      await expect.poll(async () => (await fs.readdir(tmp)).length).toBe(0);
      await expect(fs.access(marker)).rejects.toThrow();
    } finally { release(); spy.mockRestore(); if (old === undefined) delete process.env.UPLOAD_TMP_DIR; else process.env.UPLOAD_TMP_DIR = old; await app.close(); }
  });
  it("cleans previously saved files when a subsequent parser write fails", async () => {
    const { app, root } = await fixture(); const tmp = path.join(root, "uploads"); const old = process.env.UPLOAD_TMP_DIR; process.env.UPLOAD_TMP_DIR = tmp;
    const originalWrite = nativeFs.promises.writeFile; let writes = 0;
    const spy = vi.spyOn(nativeFs.promises, "writeFile").mockImplementation(async (...args) => {
      if (String(args[0]).startsWith(tmp + path.sep) && ++writes === 2) throw new Error("simulated write failure");
      return originalWrite(...args);
    });
    try {
      const body = form(); body.append("file", new Blob(["second"]), "second.bin");
      const response = await app.fetch(new Request("http://localhost/rpc", { method: "POST", body }));
      expect(await response.json()).toMatchObject({ status: "error", code: "internal_error" });
      expect(writes).toBe(2); expect(await fs.readdir(tmp)).toHaveLength(0);
    } finally { spy.mockRestore(); if (old === undefined) delete process.env.UPLOAD_TMP_DIR; else process.env.UPLOAD_TMP_DIR = old; await app.close(); }
  });
  it("lets a cooperative handler finish asynchronous abort cleanup before deleting uploads", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "150"; const { app, root, marker } = await fixture();
    await fs.writeFile(path.join(root, "functions/files/read/run.js"), `import fs from 'node:fs/promises';
      export const contentType = 'multipart/form-data';
      export async function run(data,ctx) {
        await new Promise(resolve => ctx.signal.aborted ? resolve() : ctx.signal.addEventListener('abort',resolve,{once:true}));
        const result = { bytes:[...await data.file.toBuffer()], aborted:ctx.signal.aborted, path:data.file.path };
        await fs.writeFile(${JSON.stringify(marker)},JSON.stringify(result));return result;
      }`);
    try {
      expect(await (await app.fetch(new Request("http://localhost/rpc", { method: "POST", body: form() }))).json()).toMatchObject({ status: "error", code: "timeout" });
      const result = await finished(marker); expect(result).toMatchObject({ bytes: [0, 255, 13, 10, 128], aborted: true });
      await expect.poll(async () => { try { await fs.access(result.path); return false; } catch { return true; } }).toBe(true);
    } finally { await app.close(); }
  });
  it("applies the deadline to pre-file middleware without later starting intake or a handler", async () => {
    process.env.API_REQUEST_TIMEOUT_MS = "60"; const { app, root, marker } = await fixture();
    const tmp = path.join(root, "uploads"), old = process.env.UPLOAD_TMP_DIR; process.env.UPLOAD_TMP_DIR = tmp;
    const mwDir = path.join(root, "missing", "slow"); await fs.mkdir(mwDir, { recursive: true });
    await fs.writeFile(path.join(root, "functions/files/read/middlewares.js"), 'export const middlewares=[{name:"slow"}];');
    await fs.writeFile(path.join(mwDir, "run.js"), `import fs from 'node:fs/promises';export async function run(_,ctx){await new Promise(r=>setTimeout(r,160));await fs.writeFile(${JSON.stringify(marker)},JSON.stringify({aborted:ctx.signal.aborted}));return ctx;}`);
    try {
      const response = await app.fetch(new Request("http://localhost/rpc", { method: "POST", headers: { "x-crpc-namespace": "files", "x-crpc-function": "read" }, body: form() }));
      expect(await response.json()).toMatchObject({ status: "error", code: "timeout" });
      expect(await finished(marker)).toEqual({ aborted: true });
      await expect(fs.access(tmp)).rejects.toThrow();
    } finally { if (old === undefined) delete process.env.UPLOAD_TMP_DIR; else process.env.UPLOAD_TMP_DIR = old; await app.close(); }
  });
});
