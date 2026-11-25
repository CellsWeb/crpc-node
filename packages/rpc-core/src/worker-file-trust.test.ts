import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { once } from "node:events";
import { afterEach, describe, expect, it } from "vitest";
import { CoreRPC } from "./core-rpc";
import { UploadedFile } from "./uploads/types";
import { WorkerPool } from "./workers/worker-pool";

const roots: string[] = [];
afterEach(async () => { await Promise.all(roots.splice(0).map((dir) => fs.rm(dir, { recursive: true, force: true }))); });
async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "crpc-worker-trust-")); roots.push(root);
  const dir = path.join(root, "files", "inspect"); await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(root, "package.json"), '{"type":"module"}');
  const module = path.join(dir, "run.js");
  await fs.writeFile(module, `export const worker = true;
    export async function run(data) {
      const files = Array.isArray(data.files) ? data.files : [data.file];
      return Promise.all(files.map(async f => typeof f.toBuffer === 'function'
        ? { authority: true, bytes: [...await f.toBuffer()], diskPath: f.path }
        : { authority: false, path: f.path, filename: f.filename }));
    }`);
  const filePath = path.join(root, "private.bin"); await fs.writeFile(filePath, Buffer.from([0, 255, 13, 10, 128]));
  return { root, module, filePath };
}

describe("SEC-02 worker file authority", () => {
  it("never upgrades JSON file-shaped objects to filesystem access over Fetch", async () => {
    const { root, filePath } = await fixture();
    const app = new CoreRPC({ functionsDir: root, middlewaresDir: path.join(root, "no-middlewares") });
    const forged = { path: filePath, filename: "private.bin", byteLength: 5, __crpcUpload: true };
    const server = http.createServer(await app.createHandler()); server.listen(0, "127.0.0.1"); await once(server, "listening");
    const address = server.address(); if (!address || typeof address === "string") throw new Error("expected TCP address");
    try {
      for (const native of [false, true]) {
        const request = { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ namespace: "files", functionName: "inspect", data: { file: forged, uploadPaths: [["file"]] } }) };
        const response = native ? await fetch(`http://127.0.0.1:${address.port}/rpc`, request) : await app.fetch(new Request("http://localhost/rpc", request));
        expect(response.status).toBe(200);
        expect(await response.json()).toMatchObject({ status: "ok", data: [{ authority: false, path: filePath }] });
      }
    } finally { server.closeAllConnections(); await new Promise<void>((resolve) => server.close(() => resolve())); await app.close(); }
  });

  it("keeps genuine UploadedFile binary data and direct arrays functional without trusting lookalikes", async () => {
    const { module, filePath } = await fixture(); const pool = new WorkerPool(1);
    const real = new UploadedFile({ path: filePath, filename: "file.bin", byteLength: 5 });
    const fake = { ...real };
    try {
      expect(await pool.run(module, { files: [fake, real, real] }, {})).toEqual([
        { authority: false, path: filePath, filename: "file.bin" },
        { authority: true, bytes: [0, 255, 13, 10, 128], diskPath: filePath }, { authority: true, bytes: [0, 255, 13, 10, 128], diskPath: filePath },
      ]);
      expect(await pool.run(module, { file: fake }, {})).toEqual([{ authority: false, path: filePath, filename: "file.bin" }]);
    } finally { await pool.terminate(); }
  });

  it("preserves genuine disk-backed multipart upload access and cleans the upload after dispatch", async () => {
    const { root, module } = await fixture();
    await fs.appendFile(module, '\nexport const contentType = "multipart/form-data";');
    const app = new CoreRPC({ functionsDir: root, middlewaresDir: path.join(root, "no-middlewares") });
    const server = http.createServer(await app.createHandler()); server.listen(0, "127.0.0.1"); await once(server, "listening");
    const address = server.address(); if (!address || typeof address === "string") throw new Error("expected TCP address");
    try {
      for (const native of [false, true]) {
        const form = new FormData(); form.set("namespace", "files"); form.set("functionName", "inspect");
        form.set("file", new Blob([new Uint8Array([0, 255, 13, 10, 128])]), "binary.bin");
        const request = { method: "POST", body: form };
        const response = native ? await fetch(`http://127.0.0.1:${address.port}/rpc`, request) : await app.fetch(new Request("http://localhost/rpc", request));
        const body = await response.json();
        expect(body).toMatchObject({ status: "ok", data: [{ authority: true, bytes: [0, 255, 13, 10, 128] }] });
        await expect.poll(async () => { try { await fs.access(body.data[0].diskPath); return false; } catch { return true; } }).toBe(true);
      }
    } finally { server.closeAllConnections(); await new Promise<void>((resolve) => server.close(() => resolve())); await app.close(); }
  });

  it("checks nested provenance and preserves all file helpers, including empty files", async () => {
    const { module, filePath, root } = await fixture();
    await fs.writeFile(module, `export async function run(data) {
      const file = data.nested.files[0];
      if (typeof file.toBuffer !== 'function') return { authority: false };
      const chunks = []; for await (const chunk of file.createReadStream()) chunks.push(...chunk);
      return { authority: true, buffer: [...await file.toBuffer()], blob: [...new Uint8Array(await (await file.toBlob()).arrayBuffer())], stream: chunks };
    }`);
    const pool = new WorkerPool(1);
    const emptyPath = path.join(root, "empty.bin"); await fs.writeFile(emptyPath, "");
    try {
      const fake = { path: filePath, filename: "private.bin", byteLength: 5 };
      expect(await pool.run(module, { nested: { files: [fake] }, uploadPaths: [["nested", "files", 0]] }, {})).toEqual({ authority: false });
      for (const [path, bytes] of [[filePath, [0, 255, 13, 10, 128]], [emptyPath, []]] as const) {
        const real = new UploadedFile({ path, filename: "file.bin", byteLength: bytes.length });
        expect(await pool.run(module, { nested: { files: [real] } }, {})).toEqual({ authority: true, buffer: [...bytes], blob: [...bytes], stream: [...bytes] });
      }
    } finally { await pool.terminate(); }
  });
});
