import fs from "node:fs";
import http from "node:http";
import { once } from "node:events";
import { describe, it, expect } from "vitest";
import { extractClientIp, extractWebClientIp, buildContext } from "./context";
import { CoreRPC } from "./core-rpc";

interface Fixture { name: string; peer: string; trust: boolean; trusted: string[]; forwarded?: string; real?: string; expected: string; }
const fixtures: Fixture[] = JSON.parse(fs.readFileSync(new URL("./testdata/trusted-proxies.json", import.meta.url), "utf8"));
describe("SEC-04 trusted socket boundary", () => {
  it.each(fixtures)("native and Fetch: $name", (fixture) => {
    const headers: Record<string, string> = {};
    if (fixture.forwarded !== undefined) headers["x-forwarded-for"] = fixture.forwarded;
    if (fixture.real !== undefined) headers["x-real-ip"] = fixture.real;
    const native = { headers, socket: { remoteAddress: fixture.peer } };
    const request = Object.assign(new Request("http://localhost/rpc", { headers }), { ip: fixture.peer });
    expect(extractClientIp(native, fixture.trust, fixture.trusted)).toBe(fixture.expected);
    expect(extractWebClientIp(request, fixture.trust, fixture.trusted)).toBe(fixture.expected);
  });

  it("never trusts forwarding headers without an actual Fetch peer", () => {
    for (const trust of [false, true]) {
      const request = new Request("http://localhost/rpc", { headers: { "x-forwarded-for": "203.0.113.7", "x-real-ip": "203.0.113.8" } });
      expect(extractWebClientIp(request, trust, ["127.0.0.0/8"])).toBe("unknown");
    }
  });
  it("uses raw socket rather than an adapter-derived ip property", () => {
    const request = { ip: "198.51.100.1", headers: { "x-forwarded-for": "198.51.100.2" }, raw: { socket: { remoteAddress: "192.0.2.7" } } };
    expect(extractClientIp(request, false)).toBe("192.0.2.7");
    expect(buildContext(request, "proxy", "echo").ip).toBe("192.0.2.7");
  });
  it.each(["localhost", "10.0.0.0/33", "10.0.0.0/8junk", "", "::ffff:10.0.0.0/104"])("rejects invalid proxy rules at configuration: %s", (rule) => {
    expect(() => new CoreRPC({ trustProxy: true, trustedProxies: [rule] })).toThrow(/prox|CIDR|address/i);
  });
  it("propagates the actual native socket and optional Fetch runtime transport without trusting headers as peers", async () => {
    const app = new CoreRPC({ functionsDir: "/missing", middlewaresDir: "/missing", trustProxy: true, trustedProxies: ["127.0.0.0/8"] });
    const registry = await app.getRegistry();
    registry.functions.set("proxy.echo", { key: "proxy.echo", namespace: "proxy", functionName: "echo", filePath: "/fixture", metadata: {}, contentType: "application/json", middlewares: [], run: async (_, ctx) => ctx.ip });
    const server = http.createServer(await app.createHandler()); server.listen(0, "127.0.0.1"); await once(server, "listening");
    const address = server.address(); if (!address || typeof address === "string") throw new Error("expected address");
    try {
      const options = { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.1, 203.0.113.7" }, body: '{"namespace":"proxy","functionName":"echo"}' };
      expect(await (await fetch(`http://127.0.0.1:${address.port}/rpc`, options)).json()).toMatchObject({ status: "ok", data: "203.0.113.7" });
      expect(await (await app.fetch(new Request("http://localhost/rpc", options), { requestIP: () => ({ address: "127.0.0.1" }) })).json()).toMatchObject({ status: "ok", data: "203.0.113.7" });
      expect(await (await app.fetch(new Request("http://localhost/rpc", options))).json()).toMatchObject({ status: "ok", data: "unknown" });
    } finally { server.closeAllConnections(); await new Promise<void>(r => server.close(() => r())); await app.close(); }
  });
});
