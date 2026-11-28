# Changelog

## 2.0.1 — release candidate, not yet published

- Refuse existing project, function and middleware destinations, including empty
  directories, files and symlinks. No force/overwrite, replacement prompt or
  automatic backup is supported. Existing namespace parents remain allowed.
- Share exclusive directory/file creation, batch preflight and ownership-aware
  rollback across shipped CLI and programmatic entrypoints. Preserve externally
  edited/injected files; never recursively remove uncertain developer trees.
- Restore CLI-first onboarding, annotated generated files and neutral ordered
  application middleware examples. Auth/rate-limit starters remain application code.
- **Migration:** scripts that precreate final targets or regenerate into customized
  code must change. Manually review, preserve important work, then rename or remove
  a conflicting target before rerunning. This is not backward-compatible with
  destructive regeneration workflows.
- Prepare core and initializer2.0.1; generated apps require core^2.0.1. Client
  remains2.0.0, with no code/package/dependency changes or republication.
- No RPC protocol/runtime, middleware execution, schema, HTTP status or IPC change.
- Publication and documentation deployment require independent review, explicit
  maintainer approval and fresh public-install verification. See
  [scaffolder migration](docs/migration.md#scaffolder-safety-migration).

## 2.0.0 — published

- Coordinated major release for fail-closed registry integrity, explicit trusted
  proxy configuration, bounded intake/worker queues and upload ownership.
- Preserve single-endpoint RPC, schemas, middleware and default HTTP 200 errors.
- Validate malformed client envelopes and stabilize React callbacks/query keys.
- Node packages and generated core dependency target 2.0.0; Go uses `/v2`, with
  matching CLI version and generated SDK selection.
- Retain verified Go multipart allocation optimization. Accept documented Bun
  Fetch stream-bounding overhead; no rejected optimization prototype is included.
- See [migration](docs/hardening-migration.md) before upgrading. Public npm and
  Go proxy/checksum installations were verified.

## Documentation restoration — core1.0.35 / client1.0.26 / scaffolder1.0.31

- Restore substantial standalone package READMEs: executable quick starts,
  schemas, middleware/authentication, file handling, client/React/React Native,
  all adapters, project structure and developer workflows.
- Restore the original centered CellsWeb logo on GitHub, npm and MkDocs overviews.
- Include the existing CellsWeb MIT license in all three npm package tarballs.
- Correct stale release-preparation wording while retaining useful migration history.
- No runtime/API/export/dependency changes. Generated core^1.0.34 remains unchanged
  and accepts1.0.35. Go stays v1.0.2; its tag/module are not republished.

## @cellsweb/rpc-client 1.0.25

- Honor custom/default fetch for browser multipart FormData even when XHR exists.
  Keep native getParts-compatible FormData on the existing XHR path when available.
- Preserve file bytes, direct file arrays, routing headers, automatic boundaries,
  abort/timeout behavior and RPC error envelopes. No public API or dependency change.
- Browser integrations intercepting global XHR should use fetchFn instead.
  Native-device file I/O is not newly certified; the native XHR implementation is unchanged.

## @cellsweb/rpc-core 1.0.34

- Enforce every declared union branch. Invalid objects/arrays no longer bypass a
  nullable/string contract. File branches retain physical file identity, MIME,
  size/count limits, branch defaults and form transforms.
- Include verified JSON body draining, Fetch documentation detail routing,
  Fastify multipart intake and Ultimate Express completed-upload handling.
- Retire documentation badges while retaining deprecated, ignored `isPublic`.
  Middleware docs expose schemas, not configured secret values/defaults.
- Supply module-mode-matched TypeBox declarations for strict ESM and CommonJS
  consumers; both use the same existing JavaScript implementation.
- Declare Node >=24.0.0; Node 24 LTS is primary. Bun is tested separately. No
  compatibility shims were added for older Node releases.

## @cellsweb/rpc-client 1.0.24

- Declare the same Node tooling/runtime policy and exclude emitted test files
  from package contents. Base and `/react` exports remain unchanged.
- Include the existing top-level/direct-array multipart file policy. Nested file
  objects remain unsupported; this release does not introduce a new wire format.

## create-cellsweb-rpc-api 1.0.30

- Require `@cellsweb/rpc-core:^1.0.34` in generated projects and Node >=24.0.0.
- Include verified production docs guards, typed binary handling and all seven
  adapter templates. Generate no deprecated visibility/badge metadata.

## Migration

Use Node 24 LTS for supported Node execution. Older versions can work naturally,
but are outside the declared/tested range; no Node 20 workaround is provided.
Bun remains a separate supported execution option, tested with Bun 1.3.11.

Review schemas that relied on the old union wildcard: explicitly list intended
types. Invalid input returns the existing HTTP 200 `validation_error` envelope;
do not add `Type.Any()` merely to conceal a validation failure. Explicit JSON
null is distinct from omitted HTTP `data` (which defaults to `{}`).

Remove `isPublic` from new application metadata. Existing typed fields remain
compatible and ignored. Authentication/authorization belong to middleware; a
remote caller cannot skip it or inject trusted identity. Disable public docs
globally when needed; no replacement visibility flag exists.

Generated-project upgrades should review template changes before applying them
to customized servers. Existing apps are not rewritten automatically. Headered
multipart routing must agree with body routing; headerless routing remains
supported. Application-error envelopes, schema validation and upload cleanup
remain in force.
