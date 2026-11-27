# Customize a CLI-generated function

Run the generator first. Edit its existing files to define your contract and business logic.

```sh
npm run create:function
# catalog → describe → application/json → tenantResolver, requestMeta
```

[Quickstart](quickstart.md) creates the application and middleware. For a noninteractive
fresh target, use --ns catalog --name describe --contentType json
--middlewares tenantResolver,requestMeta. All modes refuse an existing final folder,
even when empty. Edit generated files directly rather than regenerating over them.

## Edit run.ts: business logic

After implementing the [two middleware functions](middlewares.md), customize the
handler the CLI wrote. Its input/output types still come from constants.ts:

```ts
--8<-- "docs/examples/cli-first/customized/functions/catalog/describe/run.ts"
```

The context guard is deliberate: InferContext currently does not infer the output
shapes of string-named attachments. [Typing limits](context.md).

## Edit the generated contract and attachments

| Generated file | Customize |
|---|---|
| constants.ts | metadata, JSON/multipart content type, input/output/header schemas |
| middlewares.ts | ordered middleware names and server-owned options |
| run.ts | application business logic; return data, not an RPC envelope |
| test.ts | assertions and input/context fixtures matching your changes |

??? example "Actual CLI-generated constants.ts and middlewares.ts"

    === "constants.ts"

        ```ts
        --8<-- "docs/examples/cli-first/generated/functions/catalog/describe/constants.ts"
        ```

    === "middlewares.ts"

        ```ts
        --8<-- "docs/examples/cli-first/generated/functions/catalog/describe/middlewares.ts"
        ```

Schemas can be extended with the [supported helpers](schemas.md). Keep returned
data consistent with outputSchema. With no selected middleware the generator
omits middlewares.ts; that is not missing handler boilerplate.

Filesystem discovery maps namespace directories to operation keys. The generator
creates the paths; use the [tree](project-structure.md) only when navigating/customizing.
Registry dependency/name collisions are checked automatically; no app.init call.

[All module exports](reference/contracts.md) · [Advanced metadata](function-options.md) ·
[Workers](workers.md).
