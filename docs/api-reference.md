# Complete public API reference

Find exact identifiers, signatures, option fields, requiredness and defaults.
The machine-readable [inventory](reference/api-inventory.json) traces every
custom public declaration to source and a guide/test context. Declared options
with source limitations are labeled rather than advertised as functional.


| Surface | Reference |
|---|---|
| CoreRPC, adapters, middleware, files, errors, testing, scaffolding | [Core API](reference/core.md) |
| Raw request/client configuration and methods | [Client API](reference/client.md) |
| Provider, query, mutation, returned hook state | [React API](reference/react.md) |
| constants/run/middlewares exports | [Function contracts](reference/contracts.md) |
| TypeBox dependency keywords and constructors | [Schema reference](reference/schemas.md) |

| Cross-cutting surface | Reference |
|---|---|
| Environment / precedence | [Environment](reference/environment.md) |
| CLI flags, defaults, prompts and batch fields | [CLI](cli.md) · [source inventory](reference/cli.md) |
| Runtime defaults, request/resource limits | [Defaults and limits](reference/limits.md) |
| Error vocabulary/status | [Errors](reference/errors.md) |
| Runtime differences | [Compatibility matrix](reference/compatibility.md) |

Exported low-level transport helpers are advanced APIs, not mandatory initialization
steps. Private implementation modules are not presented as public import paths.
[Task-oriented recipes](recipes.md) · [Contributor internals](internals/index.md).
