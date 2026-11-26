# Client SDK and React

Install `@cellsweb/rpc-client@1.0.26` from npm. React is optional and
has its own `@cellsweb/rpc-client/react` entry. The package supplies JSON and
multipart callers; see [installation](getting-started.md).

<!-- compile: client.ts -->
```typescript
import { createRpcClient, RpcError } from '@cellsweb/rpc-client';
export const rpc = createRpcClient({ baseUrl: 'http://localhost:4000/rpc',
  defaultHeaders: () => ({ authorization: 'Bearer replace-with-current-credential' }) });
export async function hello(name: string) {
  try { return await rpc.request<{ greeting: string }>({ namespace: 'public', functionName: 'hello', data: { name } }); }
  catch (error) { if (error instanceof RpcError) console.error(error.code, error.details); throw error; }
}
```

`request` unwraps successful data and throws RpcError for structured RPC failures.
Forward current credentials via headers, not a caller-supplied trusted context.
Do not infer application success solely from HTTP 200. `rawRpcRequest` is also a
standalone unwrapped caller; its name does not mean it returns the raw envelope.

## Multipart fetch configuration

Client1.0.25 makes standard browser FormData use the configured fetchFn even
when XMLHttpRequest exists. Client1.0.24 selected XHR whenever available and
bypassed browser multipart fetch wrappers; upgrade the client to obtain the fix.

A web fetch wrapper can supply credentials and intercept multipart requests:

```typescript
const rpcWithCookies = createRpcClient({
  baseUrl: 'https://api.example.com/rpc',
  fetchFn: (url, init) => fetch(url, { ...init, credentials: 'include' }),
});
```

Cross-origin cookies also require the server's appropriate CORS configuration.
Preserve the supplied headers, body and signal in wrappers; use new Headers when
editing headers. Never supply a manual multipart Content-Type/boundary. Timeout,
abort and structured RPC error handling remain the client's responsibility.

React Native bridge FormData with getParts() retains the existing XHR path for
native URI-file compatibility, so fetchFn does not intercept that path. Configure
credentials through defaultHeaders/per-request headers there. No runtime global
marker, new transport option or upload-progress API is introduced. Top-level
files/direct arrays remain supported and nested files remain rejected.

<!-- compile: react-client.tsx -->
```tsx
import type { ReactNode } from 'react';
import { createRpcClient } from '@cellsweb/rpc-client';
import { RpcProvider, useRpcQuery, useRpcMutation } from '@cellsweb/rpc-client/react';
const rpc = createRpcClient({ baseUrl: 'http://localhost:4000/rpc' });
export function Provider({ children }: { children: ReactNode }) { return <RpcProvider client={rpc}>{children}</RpcProvider>; }
export function Greeting({ name }: { name: string }) {
  const query = useRpcQuery<{ greeting: string }, { name: string }>({ namespace: 'public', functionName: 'hello', data: { name } });
  const mutation = useRpcMutation<{ greeting: string }, { name: string }>({ namespace: 'public', functionName: 'hello' });
  return <button disabled={query.loading || mutation.loading} onClick={() => { void mutation.mutate({ name }).catch(console.error); }}>{query.data?.greeting ?? 'Load greeting'}</button>;
}
```

Hooks accept one options object. Query returns `data`, `loading`, `error`,
`refetch`; mutation returns `mutate`, `loading`, `error`, `reset`. Await mutate() for its response data; store that result in application state
if needed. Hooks require RpcProvider. Query deduplication/re-render ordering does not replace server-side
authorization or idempotency handling. Use [multipart](uploads.md) explicitly for
file requests; never manually omit/mismatch the generated routing fields.

## P2-B candidate: response and query correctness

The unpublished client candidate accepts only object response envelopes with
status:"ok" or status:"error". Error code/message must be strings; optional meta
must be an object, with string requestId and finite numeric durationMs when supplied.
Unknown/malformed envelopes throw RpcError with protocol_error;
malformed JSON remains parse_error. Valid application codes/details/meta are
preserved. Success may contain null or omit data for a void handler. Fetch JSON,
Fetch multipart and native getParts/XHR use the same validation policy.

Inline query onSuccess/onError callbacks no longer create automatic refetches.
Completions use the latest committed callback; concurrent requests keep their own
returned values while only the newest updates hook state. Unmount cancels owned
requests and ignores late results; enabled:false disables automatic fetching,
while refetch remains manual. Explicit refetch(null) sends null. Cancellation of
an automatic effect does not invalidate a newer manual request. Strict Mode may
perform its normal setup/cleanup replay; it does not promise one network attempt
or server-side deduplication.

Query identity distinguishes primitive types and canonicalizes nested object and
header key ordering. Array order, null/omission and JSON serialization hooks remain
significant. Blob/File identity uses object references, never file-content hashing
in rendering; reuse the same immutable file object to avoid replacing the query.
Native URI descriptors include uri/name/type: replacing bytes behind an unchanged
URI requires explicit refetch. Invalid/cyclic non-JSON inputs are not newly
supported by key calculation. Keep RpcProvider's client/configuration stable as
before; these hooks are not a cache or authorization/idempotency mechanism.
