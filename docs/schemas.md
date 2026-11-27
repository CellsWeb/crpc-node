# Validate inputs and outputs

Put TypeBox schemas next to the handler. The framework validates headers, middleware
options, input and output at their respective execution boundaries.

```ts
import { Type } from '@sinclair/typebox';
export const inputSchema = Type.Object({
  email: Type.String({ pattern: '^[^@]+@[^@]+$' }),
  count: Type.Integer({ minimum: 1, maximum: 100 }),
  note: Type.Optional(Type.String({ maxLength: 200 })),
  label: Type.Union([Type.String(), Type.Null()]),
}, { additionalProperties: false });
export const outputSchema = Type.Object({ accepted: Type.Boolean() });
```

| Intent | Use |
|---|---|
| Optional object property | `Type.Optional(schema)` |
| Explicit null | `Type.Union([schema, Type.Null()])` |
| Constrained strings | minLength, maxLength, pattern |
| Constrained numbers | minimum, maximum, exclusiveMinimum/Maximum, multipleOf |
| Arrays | items schema, minItems/maxItems/uniqueItems |
| Reject unknown object properties | `additionalProperties:false` (not the omitted default) |
| Apply a default | schema `default`; validateSchema applies TypeBox defaults |
| Multipart numeric/boolean text | [FormNum/FormBool](coercion.md) |

Input failure produces `validation_error`; invalid handler output produces
`schema_mismatch`. Do not disable output validation to conceal a handler bug.
A format name does not install a format validator: use a supported pattern or
explicitly register a TypeBox FormatRegistry validator in your application.

[Every schema option/helper](reference/schemas.md) · [Null and JSON shapes](json.md) ·
[Files](uploads.md) · [Validation lifecycle](architecture.md).

## Validation boundaries

```mermaid
flowchart LR
    I[Decoded input] --> S[Input schema]
    S -->|valid| H[Handler]
    S -->|invalid| V[validation_error]
    H --> O[Output schema]
    O -->|valid| R[ok envelope]
    O -->|invalid| E[schema_mismatch]
```

Schemas describe and check data. Authentication and authorization remain in
application middleware. [Execution order](architecture.md).
