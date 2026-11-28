# Maintain the documentation inventory

These scripts inspect source and build documentation; they do not modify SDK
implementations, registration, dependencies or published packages. Run from the
repository root. The generated JSON records include identifiers, signatures,
source locations, allowed values, defaults, required status, runtime applicability,
reference anchors, prior mentions and example/test links.

## Node source census

The TypeScript 7 native compiler used by this repository does not ship the legacy
JavaScript compiler API. The inventory alone uses TypeScript 5.9.3 as a parser in
an isolated tool directory; examples still compile with TypeScript 7 against the
published packages. This is not a runtime dependency or a compatibility shim.

```sh
npm install --prefix /tmp/crpc-docs-api-parser --ignore-scripts --no-save typescript@5.9.3
TYPESCRIPT_API_MODULE=/tmp/crpc-docs-api-parser/node_modules/typescript/lib/typescript.js node docs/tools/inventory.mjs
python3 docs/tools/render-reference.py
```

Entrypoints are the public core/client/React exports, then their declared public
members, arguments and reachable argument shapes. Separate TypeBox declarations
are explicitly classified as dependency documentation, not rpc-core exports.
Source-literal checks include CLI flags, prompts and environment intake. Review
runtime defaults and module-export contracts in supplement.json and the renderer.

## Validate paired sites

Build this and the sibling site before checking cross-runtime links:

```sh
mkdocs build --strict --site-dir /tmp/crpc-node-site
python3 docs/tools/check-docs.py . /tmp/crpc-node-site /tmp/crpc-go-site
```

The checker verifies inventory fields/unique IDs/source paths/example-reference
paths/reference anchors, local assets and links, and paired-site cross-links.
External links are listed separately: existence of a link does not prove remote
availability. Prior-document mentions are an exact-text discovery signal, not
proof of accurate historical coverage. A generated reference row is not an
executable test of every API or third-party TypeBox constructor.

The source census is pinned to the release-candidate metadata commit (containing the independently verified scaffolder safety fix)
and rejects tracked implementation changes. Public signatures remain v2-compatible;
scaffolder refusal behavior is corrected. Source links name that review commit,
which must be pushed before public documentation deployment. Updating that baseline requires a source/default review;
do not label a new API inventory as the old published revision.

Keep the handwritten task guides concise. Use snippets from docs/examples for
complete programs and focused compile tests for fragments. Review changed public
options/defaults against implementation before refreshing tables. A successful
strict build does not prove Mermaid execution or mobile/search behavior: those
need browser checks. Read the contributor testing guide for runtime tests.
