# Worker execution

Functions can export `worker = true` to opt into the existing worker path. Keep
handlers transport-neutral and use serializable inputs/results. A worker is not
an authorization bypass: middleware and input/output checks still apply.

<!-- compile: worker.ts -->
```typescript
export const worker = true;
export async function run(input: { values: number[] }) {
  return { total: input.values.reduce((sum, value) => sum + value, 0) };
}
```

Define schemas alongside the handler and build source for the selected runtime.
Do not send live HTTP objects or database connections through a worker boundary.
Framework-created UploadedFile values are supported; plain file-shaped JSON never
grants filesystem access. Configure application-owned resources explicitly.
Worker scheduling does not promise parallel speedup for every workload or replace
upload/body bounds. Test worker functions on the deployment runtime; generated
HTTP adapter smoke tests are not a benchmark or every-worker-feature matrix.

## P2-A candidate: capacity and cancellation

The unpublished candidate bounds waiting tasks to1000 by default. Set
`API_WORKER_MAX_QUEUE_SIZE` to a nonnegative safe integer before the global pool
is first used;0 allows only immediately available workers. Direct WorkerPool
construction accepts an optional second queue-capacity argument. Invalid capacity
fails configuration. Capacity counts waiting tasks separately from active workers.

Excess calls receive the `queue_full` application error: HTTP200 by default,
HTTP503 only with `useHttpStatusCodes`. Accepted tasks remain FIFO. Cancellation
removes queued tasks immediately and detaches their listeners, restoring capacity.
Active canceled tasks retire their worker; its task settles only after termination
completes, then the pool replaces the slot. Failed calls are never replayed.
Cancellation and termination do not promise rollback of application side effects.
