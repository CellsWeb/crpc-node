# Create your first function

A directory defines one operation. Discovery derives the namespace from parent
directories; `run.ts` supplies its handler.

```sh
npm run create:function -- --ns public --name helloAgain --contentType json
```

For a complete `public.hello` function, place these files in
`src/functions/public/hello/`:

=== "constants.ts"

    ```ts
    --8<-- "docs/examples/hello/constants.ts"
    ```

=== "run.ts"

    ```ts
    --8<-- "docs/examples/hello/run.ts"
    ```

=== "middlewares.ts"

    ```ts
    --8<-- "docs/examples/hello/middlewares.ts"
    ```

| File | Responsibility |
|---|---|
| `constants.ts` | Schemas, content type, descriptive metadata, module-level worker flag |
| `run.ts` | `run(input, context)` returns the application result |
| `middlewares.ts` | Ordered names/options of server-registered middleware |
| `test.ts` | Generated regression tests; edit alongside the contract |

A nested path `src/functions/admin/products/create/run.ts` becomes
namespace `admin.products`, functionName `create`, key `admin.products.create`.
Source/compiled companion selection is automatic. Duplicate logical keys and
missing/broken middleware dependencies fail readiness automatically; no manual
registry initialization call is required.

Common mistakes: returning `{status:"ok",data:…}` from `run` double-wraps the result;
return the application data. A worker runs only when `worker` is exported at module
level, not merely when metadata contains `worker:true`.

[constants.ts reference](reference/contracts.md) · [Handler/context contract](context.md) ·
[Attach middleware](middlewares.md) · [Discovery diagram](architecture.md).
