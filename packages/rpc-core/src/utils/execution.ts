import { AppError, ErrorCode } from "../errors";
import { logSystemError } from "../logger";
import { abortError } from "./abort";

// A response can settle before user code does. Keep those two lifetimes distinct
// so request-owned files are never unlinked beneath a still-running operation.
export class ExecutionScope {
  private controller = new AbortController();
  private pending = new Set<Promise<unknown>>();
  private timer?: ReturnType<typeof setTimeout>;
  private detachSource?: () => void;
  readonly signal = this.controller.signal;

  constructor(source?: AbortSignal, timeoutMs?: number, name = "Request") {
    if (source) {
      const abort = () => this.abort(source.reason);
      if (source.aborted) abort();
      else { source.addEventListener("abort", abort, { once: true }); this.detachSource = () => source.removeEventListener("abort", abort); }
    }
    const configured = timeoutMs ?? (process.env.API_REQUEST_TIMEOUT_MS ? Number(process.env.API_REQUEST_TIMEOUT_MS) : 30000);
    const budget = Number.isFinite(configured) ? configured : 30000;
    if (budget > 0 && !this.signal.aborted) this.timer = setTimeout(() => this.abort(new AppError(ErrorCode.TIMEOUT, `${name} timed out after ${budget}ms`)), budget);
  }

  abort(reason?: unknown): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.signal.aborted) this.controller.abort(reason);
  }

  throwIfAborted(): void { if (this.signal.aborted) throw abortError(this.signal); }

  run<T>(operation: () => T | PromiseLike<T>): Promise<T> {
    this.throwIfAborted();
    const work = Promise.resolve().then(() => { this.throwIfAborted(); return operation(); });
    this.pending.add(work);
    void work.then(() => this.pending.delete(work), () => this.pending.delete(work));
    return new Promise<T>((resolve, reject) => {
      const onAbort = () => { cleanup(); reject(abortError(this.signal)); };
      const cleanup = () => this.signal.removeEventListener("abort", onAbort);
      this.signal.addEventListener("abort", onAbort, { once: true });
      if (this.signal.aborted) onAbort();
      void work.then((value) => { cleanup(); resolve(value); }, (error) => { cleanup(); reject(error); });
    });
  }

  async finish(cleanup: () => void | Promise<void> = () => {}): Promise<void> {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined; this.detachSource?.(); this.detachSource = undefined;
    if (this.pending.size === 0) { await cleanup(); return; }
    void Promise.allSettled([...this.pending]).then(cleanup).catch((error) => logSystemError("Deferred request cleanup failed", error));
  }
}

export function bindNodeCancellation(req: any, res: any, scope: ExecutionScope): () => void {
  const raw = req.raw ?? req; const response = res.raw ?? res;
  const bindings: (() => void)[] = [];
  const listen = (target: any, event: string, listener: () => void) => {
    if (typeof target?.on !== "function") return;
    target.on(event, listener); bindings.push(() => target.removeListener?.(event, listener));
  };
  const abort = () => scope.abort();
  listen(raw, "aborted", abort);
  listen(raw, "close", () => { if (raw.complete !== true && raw.readableEnded !== true) abort(); });
  const responseClosed = () => { if (response.aborted || !response.finished && !response.writableFinished && !response.writableEnded) abort(); };
  listen(response, "close", responseClosed);
  if (!raw.aborted && !response.aborted) {
    const socket = raw.socket;
    listen(typeof socket?.on === "function" ? socket : response.socket, "close", responseClosed);
  }
  if (raw.aborted || response.aborted) abort();
  return () => { for (const detach of bindings) detach(); };
}
