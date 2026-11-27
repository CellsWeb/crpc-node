# Create ordinary application middleware

A middleware reads headers, receives server-configured options and returns the
context passed to the next attachment. It is your application code, not built-in identity or RBAC.

```sh
npm run create:middleware
# Name: tenantResolver
npm run create:middleware
# Name: requestMeta
npm run create:function
# Select both for the function; review tenantResolver before requestMeta.
```

## 1. Customize tenantResolver

The CLI wrote constants.ts, run.ts and test.ts. Configure a fallback in constants.ts;
replace the generated run body with your metadata resolver:

=== "constants.ts"

    ```ts
    --8<-- "docs/examples/cli-first/customized/middlewares/tenantResolver/constants.ts"
    ```

=== "run.ts"

    ```ts
    --8<-- "docs/examples/cli-first/customized/middlewares/tenantResolver/run.ts"
    ```

A client-provided tenant label is metadata, not permission or verified membership.
Any such policy belongs to your application, if it needs one.

## 2. Consume earlier context in requestMeta

Keep its generated empty options/header schemas. Customize run.ts:

```ts
--8<-- "docs/examples/cli-first/customized/middlewares/requestMeta/run.ts"
```

## 3. Review the generated attachment order

Edit the existing function middlewares.ts to pass application options:

```ts
--8<-- "docs/examples/cli-first/customized/functions/catalog/describe/middlewares.ts"
```

Execution is left to right. In the tested wizard, selection order became attachment
order. The CLI does **not** discover a dependency graph, add required producers, or
prove that earlier output has the shape a later middleware expects. Check/edit the list.
The example checks its context dependency explicitly at execution time.

| Export | Meaning |
|---|---|
| metadata | optional description/name for discovery/docs; no privileged policy |
| optionsSchema | validates/defaults attachment configuration in Node |
| headersSchema | validates declared header shapes, not business permission |
| run: `MiddlewareFn<Options, Extension>` | checks this middleware's own construction/return type |
| context returned from run | preserve framework fields with ...context; add your values |

MiddlewareModule has no first-class requires/provides/dependencies field. Runtime
readiness resolves attached names and executable modules, not context-output
contracts. `InferContext<typeof middlewares>` currently erases the attachment type:
read [context typing limits](context.md) before relying on it. Update generated tests
when changing the return fields/options; their original assertions describe the stub.

[Handler customization](functions.md) · [Optional policy recipes](recipes.md) ·
[Full options](reference/core.md).
