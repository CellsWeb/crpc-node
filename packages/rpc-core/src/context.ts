import type { IncomingMessage } from "node:http";
import { createId } from "@paralleldrive/cuid2";
import { getWebPeer, proxyClientIp } from "./utils/proxy";

export interface MiddlewareContext {
  readonly requestId: string;
  readonly ip: string;
  readonly namespace: string;
  readonly functionName: string;
  readonly requestStartTime: number;
  readonly req: IncomingMessage;
  readonly signal?: AbortSignal;
  [key: string]: unknown;
}

export type InferContext<T = unknown> = MiddlewareContext;

const REQUEST_ID_REGEX = /^[a-zA-Z0-9_\-\.]{1,64}$/;

export function extractClientIp(req: IncomingMessage | any, trustProxy: boolean = false, trustedProxies: readonly string[] = []): string {
  const raw = req.raw ?? req;
  const headers = raw.headers ?? req.headers ?? {};
  const header = (key: string): string | undefined => {
    const value = typeof headers.get === "function" ? headers.get(key) : headers[key];
    return Array.isArray(value) ? value.join(",") : typeof value === "string" ? value : undefined;
  };
  return proxyClientIp(raw.socket?.remoteAddress, header("x-forwarded-for"), header("x-real-ip"), trustProxy, trustedProxies);
}

export interface BuildContextOptions {
  trustProxy?: boolean;
  trustedProxies?: readonly string[];
  signal?: AbortSignal;
}

export function buildContext(
  req: IncomingMessage | any,
  namespace: string,
  functionName: string,
  options?: BuildContextOptions,
): MiddlewareContext {
  const headers = req.headers ?? req.raw?.headers ?? {};
  const customId = headers["x-request-id"] ?? headers["X-Request-Id"];
  const isValidCustomId = typeof customId === "string" && REQUEST_ID_REGEX.test(customId.trim());
  const requestId = isValidCustomId ? customId.trim() : createId();

  const rawReq = req.raw ?? req;
  const signal = options?.signal ?? rawReq?.signal;

  return {
    requestId,
    ip: extractClientIp(req, options?.trustProxy ?? false, options?.trustedProxies),
    namespace,
    functionName,
    requestStartTime: Date.now(),
    req: rawReq,
    signal,
  };
}

export function extractWebClientIp(request: Request, trustProxy: boolean = false, trustedProxies: readonly string[] = []): string {
  return proxyClientIp(getWebPeer(request), request.headers.get("x-forwarded-for") ?? undefined, request.headers.get("x-real-ip") ?? undefined, trustProxy, trustedProxies);
}

export function buildWebContext(
  request: Request,
  namespace: string,
  functionName: string,
  options?: BuildContextOptions,
): MiddlewareContext {
  const customId = request.headers.get("x-request-id");
  const isValidCustomId = typeof customId === "string" && REQUEST_ID_REGEX.test(customId.trim());
  const requestId = isValidCustomId ? customId.trim() : createId();

  return {
    requestId,
    ip: extractWebClientIp(request, options?.trustProxy ?? false, options?.trustedProxies),
    namespace,
    functionName,
    requestStartTime: Date.now(),
    req: request as any,
    signal: options?.signal ?? request.signal,
  };
}
