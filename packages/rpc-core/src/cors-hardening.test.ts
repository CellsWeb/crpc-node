import http from "node:http";
import { once } from "node:events";
import { describe, expect, it } from "vitest";
import { CoreRPC, computeCorsHeaders, type CorsOptions } from "./core-rpc";

describe("SEC-01 credentialed CORS", () => {
  it.each(["https://attacker.example", "null", ""])("defaults to public non-credentialed CORS for %s", (origin) => {
    const headers = computeCorsHeaders(origin, true);
    expect(headers["Access-Control-Allow-Origin"]).toBe("*");
    expect(headers["Access-Control-Allow-Credentials"]).toBeUndefined();
  });

  it.each<CorsOptions>([
    { credentials: true }, { credentials: true, origin: true },
    { credentials: true, origin: "*" }, { credentials: true, origin: ["https://safe.example", "*"] },
  ])("rejects ambiguous or wildcard credential configuration %j", (cors) => {
    expect(() => new CoreRPC({ cors })).toThrow(/origin/i);
    expect(() => computeCorsHeaders("https://attacker.example", cors)).toThrow(/origin/i);
  });

  it.each<CorsOptions['origin']>([
    "https://safe.example", ["https://safe.example"], (origin) => origin === "https://safe.example",
  ])("varies on allowed AND rejected origins", (origin) => {
    const cors = { origin, credentials: true };
    expect(computeCorsHeaders("https://safe.example", cors)).toMatchObject({
      "Access-Control-Allow-Origin": "https://safe.example", "Access-Control-Allow-Credentials": "true", Vary: "Origin",
    });
    expect(computeCorsHeaders("https://attacker.example", cors)).toMatchObject({ Vary: "Origin" });
    expect(computeCorsHeaders("https://attacker.example", cors)["Access-Control-Allow-Origin"]).toBeUndefined();
  });

  it("uses the same policy on live HTTP and Fetch without replacing existing Vary", async () => {
    const app = new CoreRPC({ functionsDir: "/nonexistent-functions", middlewaresDir: "/nonexistent-middlewares", cors: { origin: ["https://safe.example"], credentials: true } });
    const handler = await app.createHandler();
    const server = http.createServer((req, res) => { res.setHeader("Vary", "Accept-Encoding"); void handler(req, res); });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("expected TCP address");
    try {
      for (const origin of ["https://safe.example", "https://attacker.example", "null"]) {
        for (const method of ["GET", "OPTIONS"]) {
          const request = { method, headers: { Origin: origin } };
          const native = await fetch(`http://127.0.0.1:${address.port}/health`, request);
          const web = await app.fetch(new Request("http://localhost/health", request));
          expect(native.headers.get("access-control-allow-origin")).toBe(web.headers.get("access-control-allow-origin"));
          expect(native.headers.get("access-control-allow-credentials")).toBe(origin === "https://safe.example" ? "true" : null);
          expect(native.headers.get("vary")).toContain("Accept-Encoding");
          expect(native.headers.get("vary")).toContain("Origin");
          expect(web.headers.get("vary")).toBe("Origin");
          await native.text();
        }
      }
    } finally { server.closeAllConnections(); await new Promise<void>((resolve) => server.close(() => resolve())); await app.close(); }
  });
});
