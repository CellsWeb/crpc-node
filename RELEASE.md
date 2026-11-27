# Release engineering

## Coordinated2.0.0 candidate — unpublished

Prepare @cellsweb/rpc-core2.0.0, @cellsweb/rpc-client2.0.0 and
create-cellsweb-rpc-api2.0.0 together. The initializer requires core^2.0.0.
Go SDK/CLI uses github.com/CellsWeb/crpc-go/v2 at v2.0.0; never tag the v1
module path with a v2 tag. See [migration](docs/hardening-migration.md).

The currently public v1 line (core1.0.35/client1.0.26/initializer1.0.31 and
Go v1.0.2) remains immutable and available. Candidate tarball/private-proxy
installation tests are not public-registry availability checks.

After independent verification and explicit publication approval:

1. Recheck remote ancestry, approved HEADs, version/tag absence and artifact hashes.
2. Publish inspected core2.0.0, client2.0.0, then initializer2.0.0; core must be
   available before the initializer. Use browser2FA; never expose credentials.
3. Tag the verified `/v2` Go tree v2.0.0, verify public proxy/checksum resolution,
   then fresh-install the versioned CLI and inspect its generated SDK requirement.
4. Verify public-only npm/Go consumers, all adapters, HTTP/errors/uploads/IPC,
   docs deployment and registry README contents before claiming success.

Post-publication installation commands (not executable against public v2 yet):

```sh
npm create cellsweb-rpc-api@2.0.0 my-api -- --framework=node --yes --pm=npm
go install github.com/CellsWeb/crpc-go/v2/cmd/crpc-go@v2.0.0
```

Rollback does not overwrite versions/tags: stop remaining publication, document
any partial release, restore a prior npm dist-tag only with author approval, and
publish a reviewed forward fix if needed. Existing Go tags remain immutable;
retraction requires a separately approved subsequent release. Users can explicitly
pin the compatible prior v1 line while planning the documented security migration.
No release action is authorized by preparation alone.

## Checklist for future releases

This is maintainer guidance, not permission to publish or change versions.

1. Scope and review the change, including cross-runtime protocol effects. Use
   focused commits and feature branches. Require reproducible red/green evidence
   for bug fixes, relevant full suites and independent review.
2. Preserve local unrelated files; use clean release worktrees. Fetch current
   refs and confirm an approved integration is a fast-forward. Never force a
   verified branch or replace a published tag. Check branch protections.
3. Check actual public versions, approved package/module metadata, engines,
   dependency ranges and entrypoints. An npm version being unused is not a
   reservation. Choose new versions deliberately; never retry a failed publish
   with an invented version.
4. Build, typecheck, test and inspect npm pack --dry-run and actual tarballs for
   every publishable package. Check exports/declarations/bins and accidental
   files. For local unreleased tests, explicitly select local tarballs only in
   disposable application manifests; never confuse that with a public install.
5. After explicit release approval, publish core before a scaffolder that
   requires its new SDK range. Publish the client with its own approved version.
   Use the official registry/public access, browser authentication when required,
   and one publishing process at a time. Never put credentials in reports.
6. For Go, use a new root-module tag at the approved commit. The installed CLI
   and generated SDK must resolve the same released module. Verify the public
   proxy and checksum database; do not hide propagation failures with older code.
7. Repeat registry-only npm/Go installations with fresh caches, no local SDK
   links/replacements/workspaces. Exercise all seven adapters, Bun, HTTP error
   envelopes, docs disabled/detail routes, multipart limits and cleanup, and IPC.
8. Update published-version prose and changelogs after real publication checks.
   Main pushes changing docs trigger the existing GitHub Pages workflow; review
   deployment timing together with the source push. Do not silently publish docs
   describing versions that are not available.

## Validation commands

```sh
pnpm build
pnpm typecheck
pnpm test
pnpm --filter @cellsweb/rpc-core test:types
```

For Go, run build/tests/vet/race, the explicitly enabled standalone generated-app
suite and example-node IPC checks. Strict MkDocs builds and executable guide
examples are separate gates; a clean site build alone does not compile snippets.
Full contributor test maps and source-development setup belong in the contributor
guides. A prerelease requires explicit prerelease versions/ranges/dist-tags and
fresh artifacts; do not rename tested stable tarballs or move old tags.
