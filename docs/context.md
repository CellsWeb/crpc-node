# Pass context between middleware and handlers

Middleware can enrich the context passed to the next attachment. Put providers
before consumers in the function's generated middlewares.ts.

```ts
import type { MiddlewareContext } from '@cellsweb/rpc-core';
export function tenantLabel(context: MiddlewareContext): string {
  const tenant = context.tenant;
  if (!tenant || typeof tenant !== 'object' || !('id' in tenant) || typeof tenant.id !== 'string')
    throw new Error('tenantResolver output is missing');
  return tenant.id;
}
```

The [complete example](middlewares.md) passes tenantResolver → requestMeta → handler.
Middleware names are not automatically created context properties: values come
from what your run function actually returns.

!!! warning "Current typing limit"
    `InferContext<T>` is currently an alias of MiddlewareContext; T is unused.
    The index signature makes arbitrary keys readable as unknown. It does not
    enforce attached names, infer output fields, reject missing definitions or
    detect incompatible provider outputs. `MiddlewareFn<Options, Extension>` checks
    a provider's own return shape, not linkage to a string-named attachment list.
    Narrow values with application guards/types; do not describe unknown as
    compile-time dependency safety. Runtime readiness checks names separately.

| Framework field | Behavior |
|---|---|
| requestId | readonly correlation identifier, not business identity |
| namespace / functionName | server-selected operation |
| ip | socket/trusted-proxy metadata; standalone Fetch may be unknown |
| requestStartTime | timestamp in milliseconds |
| req | underlying request; Web adapters supply Request despite historical IncomingMessage declaration |
| signal | optional cooperative cancellation |
| additional fields | your middleware's values; narrow their types |

Preserve framework fields when extending context. Workers receive a serializable
subset; request objects/functions/AbortSignal are not transferred. In-process
contextOverrides is a trusted test facility, not a client JSON feature.

[Full API](reference/core.md) · [Ordered attachments](middlewares.md) · [Optional recipes](recipes.md).
