import type { IncomingMessage } from "node:http";
import type { TSchema } from "@sinclair/typebox";
import { AppError, ErrorCode, isAppError, toAppError } from "./errors";
import { logRequestError, logRequestSuccess, logSystemError } from "./logger";
import type { MiddlewareContext } from "./context";
import type { Registry, RegisteredFunction } from "./registry";
import { getHighResDurationMs } from "./utils/timing";
import { ExecutionScope } from "./utils/execution";
import { validateSchema } from "./utils/typebox";
import { getGlobalWorkerPool } from "./workers/worker-pool";

export interface PipelineOptions {
  key: string;
  data: unknown;
  headers?: Record<string, unknown>;
  context: MiddlewareContext;
  registry: Registry;
  timeoutMs?: number;
  skipMiddlewares?: boolean;
  execution?: ExecutionScope;
}

export interface PipelineSuccessResult<T = unknown> {
  status: "ok";
  data: T;
  durationMs: number;
  requestId: string;
  meta: {
    requestId: string;
    durationMs: number;
  };
}

export interface PipelineErrorResult {
  status: "error";
  code: string;
  message: string;
  details?: unknown;
  meta: {
    requestId: string;
    durationMs: number;
  };
}

export type PipelineResult<T = unknown> = PipelineSuccessResult<T> | PipelineErrorResult;

function prepareHeadersForSchema(
  schema: TSchema | undefined,
  headers: Record<string, unknown>,
): Record<string, unknown> {
  if (
    !schema ||
    typeof schema !== "object" ||
    (schema as any).type !== "object" ||
    !(schema as any).properties
  ) {
    return headers;
  }

  const result: Record<string, unknown> = { ...headers };
  const lowerMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(headers)) {
    lowerMap.set(k.toLowerCase(), v);
  }

  for (const propKey of Object.keys((schema as any).properties)) {
    if (result[propKey] === undefined) {
      const match = lowerMap.get(propKey.toLowerCase());
      if (match !== undefined) {
        result[propKey] = match;
      }
    }
  }

  return result;
}

export async function executeMiddlewareChain(
  fnEntry: RegisteredFunction,
  registry: Registry,
  context: MiddlewareContext,
  headers: Record<string, unknown>,
  key: string,
  startTime?: [number, number],
  execution?: ExecutionScope,
): Promise<MiddlewareContext> {
  const reqStartTime = startTime ?? process.hrtime();
  const requestId = context.requestId;
  let currentContext: MiddlewareContext = context;

  for (const mwConfig of fnEntry.middlewares) {
    execution?.throwIfAborted();
    const mwEntry = registry.middlewares.get(mwConfig.name);
    if (!mwEntry) {
      logSystemError(
        `Security Boundary Violation: Middleware "${mwConfig.name}" declared on ${key} but not found in registry.`,
      );
      const durationMs = getHighResDurationMs(reqStartTime);
      const err = new AppError(
        ErrorCode.INTERNAL_ERROR,
        `Required middleware "${mwConfig.name}" is not registered on this server`,
      );
      logRequestError(requestId, err.code, err.message, durationMs);
      throw err;
    }

    const preparedMwHeaders = prepareHeadersForSchema(mwEntry.headersSchema, headers);
    if (mwEntry.headersSchema) {
      validateSchema(
        mwEntry.headersSchema,
        preparedMwHeaders,
        `Middleware headers for "${mwConfig.name}"`,
      );
    }

    const mwOptions = mwConfig.options ?? {};
    const validatedOptions = mwEntry.optionsSchema
      ? validateSchema(
          mwEntry.optionsSchema,
          mwOptions,
          `Middleware options for "${mwConfig.name}"`,
        )
      : mwOptions;

    const invoke = () => mwEntry.run(
      {
        headers: preparedMwHeaders as Record<string, unknown>,
        options: validatedOptions,
        function: {
          key,
          namespace: fnEntry.namespace,
          functionName: fnEntry.functionName,
          metadata: fnEntry.metadata,
          contentType: fnEntry.contentType,
        },
      },
      currentContext,
    );
    const mwResult = execution ? await execution.run(invoke) : await invoke();

    if (mwResult && typeof mwResult === "object") {
      currentContext = execution ? { ...mwResult, signal: execution.signal } as MiddlewareContext : mwResult as MiddlewareContext;
    }
  }

  return currentContext;
}

export async function runPipeline<T = unknown>(
  options: PipelineOptions,
): Promise<PipelineSuccessResult<T>> {
  const execution = options.execution ?? new ExecutionScope(options.context.signal, options.timeoutMs, `Function ${options.key}`);
  try {
    execution.throwIfAborted();
    return await executePipeline<T>({ ...options, execution, context: { ...options.context, signal: execution.signal } });
  } finally {
    if (!options.execution) await execution.finish();
  }
}

async function executePipeline<T>(options: PipelineOptions & { execution: ExecutionScope }): Promise<PipelineSuccessResult<T>> {
  const startTime = process.hrtime();
  const { key, registry, context } = options;
  const requestId = context.requestId;
  const headers = options.headers ?? {};

  const fnEntry = registry.functions.get(key);
  if (!fnEntry) {
    const durationMs = getHighResDurationMs(startTime);
    const err = new AppError(
      ErrorCode.FUNCTION_NOT_FOUND,
      `Function "${key}" not found in registry`,
    );
    logRequestError(requestId, err.code, err.message, durationMs);
    throw err;
  }

  let currentContext: MiddlewareContext = context;

  // 1. Execute middleware chain (unless already executed during header-based streaming phase)
  if (!options.skipMiddlewares) {
    currentContext = await executeMiddlewareChain(fnEntry, registry, context, headers, key, startTime, options.execution);
  }

  // 2. Validate function headers
  const preparedFnHeaders = prepareHeadersForSchema(fnEntry.headersSchema, headers);
  if (fnEntry.headersSchema) {
    validateSchema(fnEntry.headersSchema, preparedFnHeaders, `Headers for "${key}"`);
  }

  // 3. Validate function input
  const validatedInput = fnEntry.inputSchema
    ? validateSchema(fnEntry.inputSchema, options.data, `Input for "${key}"`)
    : options.data;

  // 4. Check abort signal before starting function execution
  if (currentContext.signal?.aborted) {
    const durationMs = getHighResDurationMs(startTime);
    const err = new AppError(ErrorCode.INTERNAL_ERROR, "Request was aborted");
    logRequestError(requestId, err.code, err.message, durationMs);
    throw err;
  }

  // 5. Execute function (Worker thread or main thread with timeout)
  let rawResult: unknown;

  if (fnEntry.worker) {
    // Multi-threaded worker execution:
    // Strip non-clonable properties from context before sending to worker thread
    const serializableContext: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(currentContext)) {
      if (k === "req" || typeof v === "function" || v instanceof AbortSignal) continue;
      serializableContext[k] = v;
    }

    rawResult = await options.execution.run(() => getGlobalWorkerPool().run(
      fnEntry.filePath,
      validatedInput,
      serializableContext,
      undefined,
      options.execution.signal,
    ));
  } else {
    rawResult = await options.execution.run(() => fnEntry.run(validatedInput, currentContext));
  }
  options.execution.throwIfAborted();

  // 6. Validate function output
  let validatedOutput = rawResult;
  if (fnEntry.outputSchema) {
    try {
      validatedOutput = validateSchema(
        fnEntry.outputSchema,
        rawResult,
        `Output for "${key}"`,
      );
    } catch (schemaErr) {
      logSystemError(
        `Output schema mismatch — bug in run.ts for function ${key}`,
        schemaErr,
      );
      const durationMs = getHighResDurationMs(startTime);
      const err = new AppError(
        ErrorCode.SCHEMA_MISMATCH,
        "Response schema mismatch — check function run.ts output.",
        isAppError(schemaErr) ? schemaErr.details : undefined,
        false,
      );
      logRequestError(requestId, err.code, err.message, durationMs);
      throw err;
    }
  }

  const durationMs = getHighResDurationMs(startTime);
  logRequestSuccess(requestId, key, durationMs);

  return {
    status: "ok",
    data: validatedOutput as T,
    durationMs,
    requestId,
    meta: {
      requestId,
      durationMs,
    },
  };
}
