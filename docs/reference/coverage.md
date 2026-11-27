# API documentation coverage

[Download API inventory](api-inventory.json) · [Coverage data](coverage.json) ·
[How the inventory is generated](../tools/README.md)

Every inventoried public symbol, parameter or field has a source link and a
reference anchor. The inventory distinguishes framework exports, CLI implementation
exports and external schema dependency APIs. Platform-inherited members and private
implementation modules have justified exclusions in the JSON.

Use the task guides to learn a workflow; use generated references to find exact
names and signatures. Runtime-default overrides are reviewed separately from
language declaration defaults. Source and regression-test links support review;
they do not claim every possible configuration was executed.

## Known declaration and behavior limits

- CoreRpcOptions.onTelemetry is declared but not forwarded by the 2.0.0 constructor.
  Low-level request options have a hook; do not promise constructor telemetry.
- FunctionMetadata.worker is declared but does not select worker dispatch.
  Export module-level worker from run/constants instead.
- TypeBox native-only types do not imply JSON wire support. Format names require
  application-installed FormatRegistry validators.
- React hooks have request state and stable query identity, not a shared query cache.

These are documented source behaviors, not silently repaired runtime changes.

## Scaffolder source revision

The census follows the independently verified safety commit rather than the older
published v2.0.0 writer. Public signatures are unchanged; refusal semantics are
corrected. Private writer helpers are implementation details, not new public APIs.
See [release availability](../cli.md#release-availability).
