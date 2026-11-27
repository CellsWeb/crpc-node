import { afterEach, expect, it, vi } from "vitest";
import { buildWebContext } from "@cellsweb/rpc-core";
import { run } from "./run";
afterEach(() => vi.unstubAllEnvs());
it("accepts a verified key and rejects the wrong key", async () => {
  vi.stubEnv("APP_API_TOKEN", "docs-test-key");
  const context = buildWebContext(new Request("http://localhost/rpc"), "public", "hello");
  const fn = { key: "public.hello", namespace: "public", functionName: "hello", metadata: {}, contentType: "application/json" as const };
  const result = await run({ headers: { authorization: "Bearer docs-test-key" }, options: { role: "writer" }, function: fn }, context);
  expect(result.actor).toEqual({ id: "service", role: "writer" });
  await expect(run({ headers: { authorization: "Bearer wrong" }, options: { role: "writer" }, function: fn }, context)).rejects.toMatchObject({ code: "unauthorized" });
});
