# Create and attach middleware

Middleware runs in attachment order before input validation and the handler.
Return the next context or throw `AppError` to stop the call.

```sh
npm run create:middleware -- --name apiKey --description 'Verify the application API key'
```

Place these in `src/middlewares/apiKey/`:

=== "constants.ts"

    ```ts
    --8<-- "docs/examples/auth/constants.ts"
    ```

=== "run.ts"

    ```ts
    --8<-- "docs/examples/auth/run.ts"
    ```

Update the generated test when changing its options or authentication contract:

??? example "Matching test.ts (run with npm test)"

    ```ts
    --8<-- "docs/examples/auth/test.ts"
    ```

Attach it in the target function's `middlewares.ts`:

```ts
--8<-- "docs/examples/auth/attachment.ts"
```

| Export | Type / default | Behavior |
|---|---|---|
| `metadata` | optional name/description | Documentation classification |
| `headersSchema` | optional TypeBox schema | Validated before middleware runs; declared header names match case-insensitively |
| `optionsSchema` | optional TypeBox schema | Validates/applies defaults to this attachment's options |
| `run` | `MiddlewareFn<Options, Extension>` | Required; async function returning context |
| attachment `name` | required string | Must resolve to registered middleware |
| attachment `options` | optional object, `{}` | Server configuration, never caller identity |

The example uses application-defined `APP_API_TOKEN`; configure it before running.
It demonstrates a shared service key, not end-user sessions. Never place actual
secrets into schema defaults/examples or public metadata.

[Authentication](authentication.md) · [Authorization/context](context.md) ·
[Rate limiting](rate-limiting.md) · [Complete middleware types](reference/core.md).
