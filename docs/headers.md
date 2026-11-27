# Validate request headers

Use headersSchema for required header shape; verify credential values in middleware.
Schema validation alone does not authenticate a caller.

```ts
// constants.ts for a function or a middleware
import { Type } from '@sinclair/typebox';
export const headersSchema = Type.Object({
  authorization: Type.String({ minLength: 1 }),
  'x-tenant-id': Type.String({ minLength: 1 }),
});
```

```sh
curl http://localhost:4000/rpc -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $APP_API_TOKEN" -H 'X-Tenant-Id: demo' \
  -d '{"namespace":"public","functionName":"hello","data":{"name":"Ada"}}'
```

Apply the schema to that function, or its attached middleware, before using the
example. APP_API_TOKEN must be the key configured by the [authentication recipe](authentication.md).

| Header/option | Rule |
|---|---|
| schema names | declared names match case-insensitively |
| middleware headers/options | checked before that middleware executes |
| function headers | checked at the function-validation boundary |
| Authorization | application verifier checks value and permission |
| X-Request-Id | accepted identifier shape; not identity proof |
| X-CRPC-Namespace / X-CRPC-Function | paired routing metadata; multipart body must agree |
| X-Forwarded-For / X-Real-IP | ignored without an explicitly trusted socket peer |

Avoid `additionalProperties:false` on a header object unless you deliberately
account for ordinary transport headers; it may reject headers added by the browser.
[Middleware](middlewares.md) · [Routing](architecture.md) · [Proxy trust](security-configuration.md).
