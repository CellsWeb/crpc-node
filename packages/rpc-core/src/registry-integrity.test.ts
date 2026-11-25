import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { CoreRPC } from "./core-rpc";
import { buildRegistry } from "./registry";

const roots: string[] = [];
afterEach(async () => { await Promise.all(roots.splice(0).map((dir) => fs.rm(dir, { recursive: true, force: true }))); });
async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "crpc-registry-gate-")); roots.push(root);
  await fs.writeFile(path.join(root, "package.json"), '{"type":"module"}');
  const fn = path.join(root, "functions", "users", "read"); await fs.mkdir(fn, { recursive: true });
  await fs.writeFile(path.join(fn, "run.js"), 'export async function run(input, ctx) { return { input, trace: ctx.trace }; }');
  return { root, fn, options: { functionsDir: path.join(root, "functions"), middlewaresDir: path.join(root, "middlewares"), strict: false } };
}

describe("SEC-03 automatic filesystem registry gate", () => {
  it.each([false, true])("fails closed on a broken middleware attachment module even with strict=%s", async (strict) => {
    const { fn, options } = await fixture();
    await fs.writeFile(path.join(fn, "middlewares.js"), 'throw new Error("broken auth dependency");');
    await expect(buildRegistry({ ...options, strict })).rejects.toThrow(/middleware|auth dependency/i);
  });
  it("fails closed when function constants containing auth configuration cannot import", async () => {
    const { fn, options } = await fixture(); await fs.writeFile(path.join(fn, "constants.js"), 'throw new Error("broken config");');
    await expect(new CoreRPC(options).createHandler()).rejects.toThrow(/constants/i);
  });
  it.each(["handler", "fetch", "execute"])("automatically rejects missing middleware before %s readiness", async (entry) => {
    const { fn, options } = await fixture();
    await fs.writeFile(path.join(fn, "middlewares.js"), 'export const middlewares = [{name: "auth"}];');
    const app = new CoreRPC(options);
    if (entry === "handler") await expect(app.createHandler()).rejects.toThrow(/auth/);
    else if (entry === "fetch") await expect(app.fetch(new Request("http://localhost/health"))).rejects.toThrow(/auth/);
    else expect(await app.execute("users.read", {})).toMatchObject({ status: "error", code: "internal_error" });
  });
  it("rejects malformed attachment declarations instead of silently removing authorization", async () => {
    const { fn, options } = await fixture(); await fs.writeFile(path.join(fn, "middlewares.js"), 'export const middlewares = "auth";');
    await expect(buildRegistry(options)).rejects.toThrow(/middleware/i);
  });
  it("preserves discovery, options and sequential middleware context with no manual initialization", async () => {
    const { fn, options } = await fixture();
    await fs.writeFile(path.join(fn, "middlewares.js"), 'export const middlewares = [{name:"auth",options:{step:"auth"}},{name:"audit",options:{step:"audit"}}];');
    for (const name of ["auth", "audit"]) {
      const dir = path.join(options.middlewaresDir, name); await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, "run.js"), 'export async function run({options}, ctx) { return {...ctx,trace:[...(ctx.trace ?? []),options.step]}; }');
    }
    expect(await new CoreRPC(options).execute("users.read", [1, null])).toMatchObject({ status: "ok", data: { input: [1, null], trace: ["auth", "audit"] } });
  });
});
