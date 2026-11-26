# P1–P2 hardening release candidate migration

This is an **unpublished, version-neutral candidate** for independent release
review. It does not change the versions already available from npm or the Go
proxy. Keep the existing installation instructions for released artifacts until
new versions are approved, published and tested from public registries.

## Shared contracts retained

The RPC endpoint, `{namespace,functionName,data}` request, arbitrary JSON data
shapes, success/error envelopes and **default HTTP 200 application errors** are
unchanged. Explicit HTTP null remains different from omitted data. Transport or
framing failures can have different statuses; standard application status mapping
remains opt-in. Authentication and authorization still belong to middleware.
Remote skip/context fields cannot establish identity. Deprecated `isPublic` /
`IsPublic` metadata remains present and ignored, with no visibility or auth effect.
Top-level/direct-array file fields remain supported; nested client file objects
are not a new supported wire format. No replacement docs-visibility flag exists.

## Registration and readiness

Fix missing middleware references, invalid registry identifiers, broken companion
modules and accidental duplicate keys before starting a server. Integrity checks
now run automatically through supported serving/invocation entrypoints; **do not
add a mandatory initialization call**. An invalid registry cannot report healthy
or dispatch work. Node retains filesystem discovery. Go retains global `init()`
and instance registration. Register before serving; concurrent registry mutation
is not supported. Remove accidental duplicate imports/registrations rather than
relying on last-writer replacement. Rebuilding a Node registry from the filesystem
is separate from accepting duplicate keys within the same build.

## Reverse proxies and client identity

A bare `trustProxy: true` / `TrustProxy: true` no longer trusts caller-provided
forwarding headers. Configure explicit trusted socket-peer IPs/CIDRs. Extraction
walks forwarding hops from right to left and stops at the nearest untrusted hop.
Malformed relevant hops and absent peer information produce `unknown`. Do not
copy an unrestricted proxy allowlist into an internet-facing deployment. A host
adapter must supply real peer metadata; a standalone Fetch Request cannot invent
it from headers. Check rate-limit keys and telemetry behind your actual proxy.

## Errors, uploads and cancellation

Unknown internal errors and Go panics are sanitized in client responses; retain
private correlated logs for diagnosis. Application authors must not put secrets
in intentionally public application-error messages/details. Serialization errors
are failures, never successful telemetry. Uploads owned by the framework are
released on terminal paths, including failure and panic. Caller-owned files are
not deleted. Do not retain request-temporary upload paths for background work;
copy/persist them before the owning execution ends.

Cancellation is not rollback and does not imply transactional execution or safe
replay. Existing file-array completion ordering and worker-context serialization
limitations remain. Physical React Native/Hermes device execution is not certified
by JavaScript transport tests. Review runtime-specific changes below and test a
representative application before upgrading.

## Node core migration

- `cors: true` now means noncredentialed public CORS (`*`), not credentialed origin
  reflection. Cookie-based cross-origin apps must name permitted origins and set
  credentials explicitly. Credentialed wildcard/implicit-origin configurations
  fail early. CORS does not replace authentication or CSRF protection.
- Worker waiting queues default to **1000**. `API_WORKER_MAX_QUEUE_SIZE=0` permits
  no waiting; overload returns `queue_full` (HTTP 200 by default, 503 with status
  mapping). Size this bound and observe overload rather than removing it.
- Queued canceled work is removed. Active canceled worker tasks retire their
  worker. Main-thread middleware/handlers are cooperative: observe `context.signal`.
  `API_REQUEST_TIMEOUT_MS` (default 30000) covers the execution scope rather than
  granting a fresh full timeout to each stage. No preemption of a synchronous JS
  CPU loop is promised. Upload cleanup waits for actual ownership release; an
  uncooperative never-settling handler can retain its files.
- Engine-controlled Fetch intake checks streamed bytes before text/formData
  buffering; the multipart wire cap allows bounded framing overhead. Fastify
  preserves a stricter host body limit. External pre-parsed bodies and upstream
  buffering still require host limits. Do not count the cap as a zero-buffering
  guarantee across every runtime.
- Worker file handles cross the trusted framework boundary; remote JSON cannot
  impersonate an UploadedFile merely by supplying a path-shaped object.

```ts
import { CoreRPC } from '@cellsweb/rpc-core';

const app = new CoreRPC({
  cors: { origin: ['https://app.example.com'], credentials: true },
  trustProxy: true,
  // Example deployment only: replace with the addresses of your actual proxies.
  trustedProxies: ['127.0.0.1/32', '::1/128'],
});
```

## Client and React migration

Fetch and native-compatible XHR reject malformed/unknown RPC envelopes with
`protocol_error`. Custom fetch functions must return actual valid envelopes;
HTTP 200 alone is not success. Valid null or omitted success data and structured
application errors remain valid. Browser multipart honors custom fetchFn and
lets FormData set its own boundary. Native getParts-compatible FormData retains
XHR; cancellation/timeout and request-ID correlation contracts remain.

Inline onSuccess/onError callbacks no longer cause automatic refetches; the latest
committed callbacks receive results. Latest-request ownership protects state, and
unmount/automatic-effect cleanup cancels its own work. Manual calls retain their
own cancellation ownership. Query identity distinguishes primitive types, sorts
object keys, preserves array order and uses file identity without hashing bytes.
Reuse a File/Blob reference if its content has not changed. A URI whose underlying
bytes change without a changed URI/name/type needs an explicit refetch. These
changes can alter request counts for code relying on previous collisions or
callback-triggered effects.

## Version and distribution proposal — approval required

Recommend **@cellsweb/rpc-core 2.0.0**, **@cellsweb/rpc-client 2.0.0** and
**create-cellsweb-rpc-api 2.0.0**. Core rejects previously accepted configuration;
client query/manual cancellation behavior can affect integrations; the initializer
must select the new core major. Treat this as a coordinated compatibility release,
not a security patch exemption from [Semantic Versioning](https://semver.org/).

No package version or dependency is changed by this candidate. Current generated
projects still declare core `^1.0.34`; that range intentionally cannot select 2.x.
After approval, prepare a separate metadata change to core `^2.0.0`, publish core
before the initializer, and verify clean public installs. Do not publish the
version-neutral rehearsal tarballs under the already-published 1.x versions.
The base and `/react` client exports and core ESM/CommonJS declarations remain.
Node >=24.0.0 remains declared; Bun is tested separately. React 19 is executed in
the candidate tests; the existing >=16.8 peer range is not proof of testing every
older React release.

For the peer migration see [Go hardening migration](https://cellsweb.github.io/crpc-go/hardening-migration/).
