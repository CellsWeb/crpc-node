import { describe, expect, it } from "vitest";
import { parseWebRequest } from "./request/web";
import { parseJsonRequest } from "./request/json";

function generated(contentType: string, total = 4096, contentLength?: string) {
  let bytesRead = 0, canceled = false;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) { if (bytesRead >= total) { controller.close(); return; } const size = Math.min(64, total - bytesRead); bytesRead += size; controller.enqueue(new Uint8Array(size).fill(32)); },
    cancel() { canceled = true; },
  }, { highWaterMark: 0 });
  const headers: Record<string,string> = { "content-type": contentType };
  if (contentLength !== undefined) headers["content-length"] = contentLength;
  const request = new Request("http://localhost/rpc", { method: "POST", body, headers, duplex: "half" } as RequestInit);
  return { request, bytes: () => bytesRead, canceled: () => canceled };
}
describe("RES-03 bounded intake", () => {
  it.each([undefined, "1"])("stops an unknown/understated JSON stream at the limit: %s", async (length) => {
    const f = generated("application/json", 4096, length);
    await expect(parseWebRequest(f.request, { maxJsonBytes: 128 })).rejects.toMatchObject({ code: "payload_too_large" });
    expect(f.bytes()).toBeLessThanOrEqual(192); expect(f.canceled()).toBe(true);
  });
  it("rejects an oversized declared JSON length without consuming the stream", async () => {
    const f = generated("application/json", 4096, "4096");
    await expect(parseWebRequest(f.request, { maxJsonBytes: 128 })).rejects.toMatchObject({ code: "payload_too_large" });
    expect(f.bytes()).toBe(0); expect(f.canceled()).toBe(true);
  });
  it("bounds malformed multipart metadata before the runtime buffers the entire stream", async () => {
    const f = generated("multipart/form-data; boundary=probe", 8 * 1024 * 1024);
    await expect(parseWebRequest(f.request, { maxMultipartBytes: 128 })).rejects.toMatchObject({ code: "payload_too_large" });
    expect(f.bytes()).toBeLessThan(4 * 1024 * 1024); expect(f.canceled()).toBe(true);
  });
  it.each(["string", "buffer"])("checks pre-parsed %s bytes before JSON decoding", async (kind) => {
    const text = JSON.stringify({ namespace: "test", functionName: "echo", data: "x".repeat(500) });
    const body = kind === "string" ? text : Buffer.from(text);
    await expect(parseJsonRequest({ body, headers: {} }, 128)).rejects.toMatchObject({ code: "payload_too_large" });
  });
  it("counts UTF-8 bytes and preserves exact-limit null input", async () => {
    const body = JSON.stringify({ namespace: "test", functionName: "echo", data: "✓" }); const size = Buffer.byteLength(body);
    const request = () => new Request("http://localhost/rpc", { method: "POST", headers: { "content-type": "application/json" }, body });
    expect((await parseWebRequest(request(), { maxJsonBytes: size })).data).toBe("✓");
    await expect(parseWebRequest(request(), { maxJsonBytes: size - 1 })).rejects.toMatchObject({ code: "payload_too_large" });
    const nullBody = '{"namespace":"test","functionName":"echo","data":null}';
    expect((await parseWebRequest(new Request("http://localhost/rpc", { method: "POST", headers: { "content-type": "application/json" }, body: nullBody }), { maxJsonBytes: Buffer.byteLength(nullBody) })).data).toBeNull();
  });
  it.each([NaN, Infinity, -1])("fails closed on invalid JSON limits: %s", async (limit) => {
    const f = generated("application/json");
    await expect(parseWebRequest(f.request, { maxJsonBytes: limit })).rejects.toThrow();
    expect(f.bytes()).toBe(0);
    expect(f.canceled()).toBe(true);
  });
});
