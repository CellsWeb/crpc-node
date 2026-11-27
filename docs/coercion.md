# Decode multipart text values

FormData serializes ordinary numbers and booleans as text. Use explicit helpers
when the function accepts multipart values.

```ts
import { Type } from '@sinclair/typebox';
import { FormNum, FormBool } from '@cellsweb/rpc-core';
export const inputSchema = Type.Object({
  quantity: FormNum({ minimum: 1, maximum: 100 }),
  enabled: FormBool(),
});
```

| Helper | Accepted / decoded | Rejected |
|---|---|---|
| `FormNum` | `"22"`, `"-3.5"` or native number → number | nonnumeric strings, unsupported exponent syntax in the string branch, violated bounds |
| `FormBool` | `"true"`, `"false"` or native boolean → boolean | `"yes"`, `"0"`, `"1"` |
| ordinary `Type.Number/Boolean` | native JSON primitive | no implicit arbitrary string conversion |

Helpers are TypeBox transforms and also accept native JSON primitives when a
schema is reused. Go's schema-directed multipart conversion accepts a different
boolean vocabulary; do not infer transport coercion for JSON/in-memory input.
[Exact helper options](reference/schemas.md) · [Uploads](uploads.md).
