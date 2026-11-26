# Function discovery, middleware and context

Source: [packages/rpc-core/src/registry.ts](https://github.com/CellsWeb/crpc-node/blob/main/packages/rpc-core/src/registry.ts) and
[packages/rpc-core/src/context.ts](https://github.com/CellsWeb/crpc-node/blob/main/packages/rpc-core/src/context.ts). Discovery executes module imports;
it is not a schema-only filesystem index. Keep import side effects intentional.

## Registry lifetime and directory conventions

CoreRPC.getRegistry lazily calls buildRegistry and caches the result per app.
buildRegistry scans central middleware first, then functions, with tinyglobby's
`**/run.{ts,js}` pattern. Constants/attachment companion files can be ts/js/mjs;
that does not make run.mjs a discovered entrypoint. Native Node without a detected
TS runner probes compiled dist/.crpc directories; this heuristic is implemented
in registry.ts, not an import resolver guarantee for arbitrary layouts.

A function needs a namespace directory and a function directory. The path relative
to functionsDir supplies the namespace segments joined with dots, functionName
is the final directory, and the key is namespace.functionName. Middleware names
come from metadata.name or the directory basename. Central middleware holds its
run function plus header/options schemas and description.

```mermaid
flowchart TD
  D["Configured directories / compiled fallback"] --> M["Import middleware run + constants"]
  M --> F["Import function run + constants + middlewares"]
  F --> K["Derive namespace.functionName"]
  K --> R["Registry Maps"]
  R --> P["Pipeline dispatch"]
  R --> V["Docs structural projection"]
```

## Module precedence

Function run is the named run export, a default function, or default.run. The
run module's metadata/contentType/header/input/output exports take precedence
over constants. worker is a **top-level export** of run or constants; setting
metadata.worker alone does not activate worker execution. Middleware attachments
are read from middlewares.ts/js/mjs first, then supported run/constants fallbacks.
Use the documented co-located files instead of relying on unusual fallbacks.

Strict mode defaults on in production and propagates import failures. On the
unpublished P1 hardening branch, broken middleware modules, function constants and
attachment modules fail startup even with strict=false; they can contain auth
configuration. Other broken function imports retain the existing strict-mode
behavior. Before buildRegistry returns, all declared middleware dependencies are
validated automatically. createHandler/start/serveBun await that build before
serving; Fetch adapters await it before any request, including readiness/health.
No manual initialization call is required. Externally owned Fetch servers may
already have bound a port, but an invalid registry cannot return healthy or run
RPC functions. A missing middleware also fails closed in the execution pipeline.
Changes to discovery need tests for imported exports, invalid modules, namespace
paths, compiled layout and actual generated apps. Filesystem access is a Node/Bun
requirement; a Fetch-shaped API does not imply arbitrary Edge discovery support.

## Middleware context

executeMiddlewareChain receives headers, validated configured options, function
metadata and current MiddlewareContext. It validates middleware headers before
options, then invokes run. Attachments are ordered; context returned by one is
passed onward. Keep state namespaced by middleware name to avoid collisions.
The context includes requestId, ip, namespace, functionName, requestStartTime,
request reference and optional signal. Headers/IP are transport input; proxy trust
must be deliberate and an address is not an authenticated identity.

Application middleware must verify credentials and establish trusted state.
The framework is not a JWT/session provider. Function headers/input are checked
later by runPipeline. Server-local contextOverrides/test helpers are not remote
HTTP/IPC options. Worker context is serialized differently; see
[client/workers](client-workers.md). Avoid handler dependence on raw req/socket
when it must also run through Fetch or in-memory execution.

## Safe changes

Adding optional documentation metadata should not alter middleware execution.
Keep isPublic ignored and retain source compatibility. Verify import/export
precedence before adding generator fields. Tests in core-rpc.test.ts and
security-hardening.test.ts plus generated-project suites exercise these paths;
[the test map](testing.md) links the exact locations.

## P2-B candidate: duplicate registration

The unpublished hardening candidate rejects two different directories declaring
the same middleware name, or two logical function paths resolving to the same
namespace.functionName key. This is fatal even with strict:false: discovery order
must never select an accidental replacement. Errors name both source paths and
flow through the existing automatic readiness gate. No manual init is required.

TS and JS run artifacts in the same directory represent one implementation:
select TS under the existing TS loader/development detection, otherwise JS, with
fallback when only one exists. Fresh registry rebuilds/process restarts remain
supported; this adds no live registry mutation or new replacement API. Go detects
collisions in its explicit/global startup registries, preserving idempotent imports
of the same global definitions rather than adding filesystem discovery.
