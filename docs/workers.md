# Run a function in a worker thread

Use a module-level flag for CPU-heavy, clone-compatible work. Middleware still runs
on the main pipeline before worker dispatch.

```ts
// constants.ts — alongside normal input/output schemas
export const worker = true;
```

| Control | Default / behavior |
|---|---|
| module `worker` | false; exported from run/constants module |
| metadata.worker | declared compatibility field; not read as the dispatch flag |
| API_WORKER_MAX_QUEUE_SIZE | 1000 waiting tasks; nonnegative safe integer;0 allows no waiting |
| worker count | max(2,min(cpuCount-1,8)); no public CoreRpcOptions worker-count field |
| full queue | queue_full; default RPC application HTTP 200, opt-in mapping503 |
| cancellation | remove queued task or retire active worker; never replay automatically |

Pass serializable input/context. req, functions and AbortSignal do not cross the
worker boundary; complex objects can lose semantics or fail cloning. Authentic
uploaded files retain provenance; caller-forged file descriptors are rejected.
Only access request-temporary files while your execution owns them.

```mermaid
flowchart LR
    A[Main: middleware and validation] --> B{Idle worker?}
    B -->|yes| W[Execute trusted handler]
    B -->|no| Q{Queue has capacity?}
    Q -->|yes| S[Bounded queue]
    Q -->|no| E[queue_full]
    S --> W
    W --> O[Validate output on main]
    X[Abort/deadline] --> C[Remove queued task or retire worker]
```

[Limits/cancellation](limits.md) · [Worker implementation](internals/client-workers.md).
