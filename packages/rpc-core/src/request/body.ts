import { AppError, ErrorCode } from "../errors";
import { abortError } from "../utils/abort";

// Multipart limits historically count decoded field/file bytes. Bound the wire
// representation too, with finite allowance for 150 part headers and delimiters.
export const MULTIPART_FRAMING_ALLOWANCE = 150 * (16 * 1024 + 256);

export function byteLimit(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error("Request body byte limit must be a finite nonnegative integer");
  return value;
}

export function oversizedBody(limit: number): AppError {
  return new AppError(ErrorCode.PAYLOAD_TOO_LARGE, `Request body exceeds maximum limit of ${limit} bytes`);
}

export function checkContentLength(value: unknown, limit: number): void {
  if (typeof value === "string" && /^\d+$/.test(value.trim()) && Number(value) > limit) throw oversizedBody(limit);
}

export function boundedWebBody(request: Request, limit: number, signal = request.signal): { stream: ReadableStream<Uint8Array>; failure: () => unknown } {
  let failure: unknown;
  try {
    byteLimit(limit);
    if (signal.aborted) throw abortError(signal);
    checkContentLength(request.headers.get("content-length"), limit);
  } catch (error) {
    void request.body?.cancel(error).catch(() => {});
    throw error;
  }
  const reader = request.body?.getReader();
  let total = 0, stopped = false, reading = false, released = false;
  let output: ReadableStreamDefaultController<Uint8Array>;
  const release = () => { if (!reading && !released && reader) { released = true; reader.releaseLock(); } };
  const detach = () => signal.removeEventListener("abort", onAbort);
  const stop = (error?: unknown) => {
    if (stopped) return;
    stopped = true; failure = error; detach();
    if (error !== undefined) output.error(error);
    void reader?.cancel(error).catch(() => {});
    release();
  };
  const onAbort = () => stop(abortError(signal));
  const stream = new ReadableStream<Uint8Array>({
    start(controller) { output = controller; signal.addEventListener("abort", onAbort, { once: true }); if (signal.aborted) onAbort(); },
    async pull(controller) {
      if (stopped) return;
      try {
        reading = true;
        const chunk: ReadableStreamReadResult<Uint8Array> = reader ? await reader.read() : { done: true, value: undefined };
        if (stopped) return;
        if (chunk.done) { stopped = true; detach(); controller.close(); return; }
        if (!(chunk.value instanceof Uint8Array)) throw new AppError(ErrorCode.INVALID_BODY, "Request body must contain byte chunks");
        total += chunk.value.byteLength;
        if (total > limit) throw oversizedBody(limit);
        controller.enqueue(chunk.value);
      } catch (error) { stop(error); }
      finally { reading = false; if (stopped) release(); }
    },
    cancel(reason) { stop(reason); },
  }, { highWaterMark: 0 });
  return { stream, failure: () => failure };
}
