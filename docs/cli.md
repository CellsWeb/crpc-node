# CLI reference: scaffold and run an application

## Release availability

This branch prepares **v2.0.1; it has not been published**. Published v2.0.0
predates the non-destructive safeguards described below. @latest commands
still select v2.0.0 until the release is publicly verified.

**Deployment gate:** do not deploy these candidate guides before fixed core and
initializer2.0.1 and the Go CLIv2.0.1 are available and tested from public registries.
Use approved private artifacts while reviewing the candidate. No package, tag or
deployment is authorized by these pages.
[Migration](migration.md#scaffolder-safety-migration) explains the intentional change.

## Non-destructive generation

Function, middleware and project generators create **new targets only**. An existing
folder (even empty), file or symlink is refused with a nonzero CLI exit. There is
no merge, force or overwrite mode. Manually review, remove or rename the existing
target before rerunning. Existing namespace parents are allowed.

Batch/file mode validates all names, targets and duplicate entries before writing.
An I/O failure removes only unchanged artifacts created by that invocation; it
retains injected/edited files and nonempty directories when ownership is uncertain.
Do not treat generation as an update command.


```sh
npm create cellsweb-rpc-api@latest my-api -- --framework=node --pm=npm --yes
cd my-api
npm run create:function -- --ns catalog --name get --contentType json
npm run create:middleware -- --name tenantResolver --description 'Resolve application metadata'
```

## Initializer flags and prompts

| Flag / argument | Default | Values / behavior |
|---|---|---|
| target directory | ./api | positional; prompted in interactive mode |
| --name / -n | directory basename | package name; does not change target directory |
| --pm | pnpm | npm /pnpm /yarn /bun |
| --framework / -f | node | node, express, fastify, ultimate-express, hono, elysia, bun |
| --yes / -y / --non-interactive | false | skip TTY questions; accept defaults |
| --skip-install / --no-install | false | write files without installing |

Framework accepts canonical names,1–7 in the displayed order, and aliases such as
vanilla/node.js, ue/ultimate, elysiajs and bun-native. Unknown framework text falls
back to node; use canonical names in automation. TTY prompts ask target directory,
package name, package manager and framework. Explicit flags bypass their question.

## Function and middleware generators

| Function flag | Default / required |
|---|---|
| --ns / --namespace | required in single-function mode |
| --name / -n | required in single-function mode |
| --contentType | json; text containing multipart selects multipart |
| --middlewares | comma-separated existing names; empty list |
| --functionsDir / --dir | configured/discovered functions directory |
| --batch | JSON object/array of specs |
| --file | JSON spec file; takes precedence over --batch |

| Middleware flag | Default / required |
|---|---|
| --name / -n | required in single mode |
| --description / -d | optional; generated fallback describes transformations for that middleware |
| --middlewaresDir / --dir | configured/discovered middleware directory |
| --batch / --file | JSON middleware specs; file takes precedence |

Interactive function prompts: namespace selection/new namespace, unique function
name, content type and available middleware multi-selection. Middleware prompts:
unique name; its description uses the generated fallback unless supplied by a flag.
An existing target exits nonzero immediately, without a replacement confirmation.
Cancellation before generation does not create a registration replacement.

```sh
npm run create:function -- --batch '[{"namespace":"catalog","name":"list","contentType":"json","middlewares":[]}]'
npm run create:middleware -- --batch '[{"name":"audit","description":"Record operations"}]'
```

## Runtime commands

| crpc command | What runs |
|---|---|
| dev [entry] | tsx watch under Node, bun --watch under Bun |
| build | tsc, then tsc-alias -f |
| start [entry] | node/bun compiled entry; production environment |
| test / test:watch | Vitest run/watch |
| test:coverage | Vitest coverage (requires the application's chosen coverage provider) |
| test:audit | Vitest verbose +JSON report in audit-reports/security-audit.json |
| create:function / create:middleware | project override script if present, otherwise built-in generator |

Remaining compiler/test flags are forwarded to those external tools. No RPC-core
version-display command is implemented; inspect npm package metadata instead.
Directory detection uses RPC_FUNCTIONS_DIR/RPC_MIDDLEWARES_DIR, package.json crpc
configuration, recognized server declarations and normal src defaults.

[Every parsed flag/prompt/source](reference/cli.md) · [Programmatic scaffolding](reference/core.md) ·
[Project files](project-structure.md).

## Batch specification fields

| Function spec | Middleware spec |
|---|---|
| namespace (alias ns), name (aliases fn/functionName) | name |
| contentType (alias type): json or multipart | description |
| middlewares: string[], description, targetDir | targetDir |

A middleware batch item can also be a name string. Item targetDir overrides the
command's directory in batch/file mode. Interactive names use letter-led
alphanumeric identifiers; namespaces use lowercase dot-separated segments.
The final project, function or middleware target must not exist: an empty directory
is also a conflict. Existing namespace parents are allowed. Review, remove or
rename a conflicting target manually; no merge, force, replacement confirmation or
automatic backup is provided. Batch validation precedes ordinary writes.

The wizard selects an ordered attachment list; it has no declared context dependency
graph or output-type verification. Review generated attachments before customizing.
