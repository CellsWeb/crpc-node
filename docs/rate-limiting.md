# Optional application recipe: rate limiting

Rate limiting here is an editable application policy, not privileged framework
middleware or a mandatory quota system.

The generated app ships editable rateLimit middleware; this is not a CoreRpcOptions
rate-limit switch. Attach it to each function needing the policy.

```ts
import { defineMiddlewares } from '@cellsweb/rpc-core';
export const middlewares = defineMiddlewares([
  { name: 'rateLimit', options: { windowSeconds: 60, maxRequests: 100 } },
]);
```

| Generated middleware option | Default | Behavior |
|---|---:|---|
| windowSeconds | 60 | window; minimum1 |
| maxRequests | 100 | points per window; minimum1 |

The key is IP + namespace + functionName. Storage is process-local; choose an
application-managed shared backend for multiple instances. Configure trusted proxies
before using IP identity behind a reverse proxy. The generated limiter cache has
256 policy entries; it is not a tenant-aware distributed quota system.

[Trusted proxies](security-configuration.md) · [Middleware](middlewares.md).
