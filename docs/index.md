<p align="center">
  <a href="https://cellsweb.com" target="_blank" rel="noopener noreferrer">
    <img src="https://cellsweb.com/logo.svg" alt="CellsWeb Logo" width="340" style="background: rgba(255, 255, 255, 0.96); padding: 16px 24px; border-radius: 16px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08); display: inline-block; max-width: 100%;" />
  </a>
</p>

# Generate first. Customize second.

CellsWeb RPC runs developer-defined functions and middleware through one RPC endpoint.
**It does not provide built-in authentication, identity, RBAC or sessions.**

```sh
npm create cellsweb-rpc-api@latest my-api -- --framework=node --pm=npm --yes
cd my-api
npm run create:middleware  # Enter tenantResolver; repeat for requestMeta
npm run create:function    # Namespace, name, content type, middleware selection
npm run dev
```

Every generator refuses an existing final target, even an empty directory. There
is no replacement prompt or bypass. Select JSON or multipart and ordered middleware.
[Use a release containing these safeguards](cli.md#release-availability).

The CLI writes the contract, attachment list and handler. Edit those generated
files; you do not need to assemble the directory boilerplate yourself.

| Your next step | Guide |
|---|---|
| Create and call an operation | [CLI-first quickstart](quickstart.md) |
| Edit generated input/output and business logic | [Customize a function](functions.md) |
| Write ordinary middleware and chain context | [Create middleware](middlewares.md) |
| Locate a generated file | [Annotated project tree](project-structure.md) |
| Find every flag or public option | [CLI reference](cli.md) · [API reference](api-reference.md) |
| Add an application policy | [Optional recipes](recipes.md) |

Middleware can read headers and server-configured options, return/store context,
and pass values to the next attachment or handler. No middleware name is privileged
by the RPC execution engine. Auth, rate-limit and storage code in starter projects
is editable application code, not a mandatory framework policy.

[Install/prerequisites](getting-started.md) · [Migration](hardening-migration.md) ·
[Other runtime](https://cellsweb.github.io/crpc-go/).
**Core/initializer 2.0.1 and client 2.0.0 are published.** Existing error envelopes, HTTP 200 application errors and
transport limits are unchanged.
