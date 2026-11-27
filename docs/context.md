# Handler and context contract

Handlers receive validated input and the context returned by ordered middleware.
The framework owns request identity, network metadata and cancellation.

```ts
import type { MiddlewareContext } from '@cellsweb/rpc-core';
export async function run(input: { name: string }, context: MiddlewareContext) {
  if (context.signal?.aborted) throw new Error('Request canceled');
  return { greeting: `Hello, ${input.name}!`, requestId: context.requestId };
}
```

| Field | Type / behavior |
|---|---|
| `requestId` | readonly string; accepted X-Request-Id must match the64-character identifier rule |
| `namespace`, `functionName` | server-selected function |
| `ip` | socket peer or explicitly trusted proxy result; standalone Fetch can be `unknown` |
| `requestStartTime` | timestamp in milliseconds |
| `req` | underlying request; Web adapters supply a Request despite the historical IncomingMessage declaration |
| `signal` | optional AbortSignal; observe it for cooperative work |
| additional keys | middleware-owned extension values; narrow their types before use |

Use `contextOverrides` only for trusted in-process tests; HTTP JSON cannot inject
that context. Middleware may extend context, but must preserve framework fields.
Workers receive a serializable subset: `req`, functions and AbortSignal are not
transferred. Complex object context may not survive structured cloning unchanged.

[Public types](reference/core.md) · [Testing](testing.md) · [Workers](workers.md).
