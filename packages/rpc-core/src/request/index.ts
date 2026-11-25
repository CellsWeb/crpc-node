import type { IncomingMessage } from "node:http";
import { AppError, ErrorCode } from "../errors";
import { detectRequestKind } from "./content-type";
import { parseJsonRequest } from "./json";
import { parseMultipartRequest } from "./multipart";

export interface ParsedRpcRequest {
  readonly kind: "json" | "multipart";
  readonly namespace: string;
  readonly functionName: string;
  readonly data: unknown;
  readonly tempFilesToCleanup: string[];
}

export async function parseRpcRequest(
  req: IncomingMessage | any,
  options?: {
    maxMultipartBytes?: number;
    maxSingleFileBytes?: number;
    maxJsonBytes?: number;
    signal?: AbortSignal;
    onBeforeFileSave?: (fields: Record<string, string | string[]>) => Promise<void>;
  },
): Promise<ParsedRpcRequest> {
  const headers = req.headers ?? req.raw?.headers ?? {};
  const contentType =
    headers["content-type"] ??
    headers["Content-Type"] ??
    (typeof headers.get === "function" ? headers.get("content-type") : undefined);
  const kind = detectRequestKind(contentType);

  if (kind === "json") {
    const parsed = await parseJsonRequest(req, options?.maxJsonBytes, options?.signal);
    return {
      kind: "json",
      namespace: parsed.namespace,
      functionName: parsed.functionName,
      data: parsed.data,
      tempFilesToCleanup: [],
    };
  }

  if (kind === "multipart") {
    const parsed = await parseMultipartRequest(
      req,
      options?.maxMultipartBytes,
      options?.maxSingleFileBytes,
      options?.onBeforeFileSave,
      options?.signal,
    );
    return {
      kind: "multipart",
      namespace: parsed.namespace,
      functionName: parsed.functionName,
      data: parsed.data,
      tempFilesToCleanup: parsed.tempFilesToCleanup,
    };
  }

  throw new AppError(
    ErrorCode.INVALID_CONTENT_TYPE,
    `Unsupported Content-Type "${contentType ?? "none"}". Expected application/json or multipart/form-data.`,
  );
}
