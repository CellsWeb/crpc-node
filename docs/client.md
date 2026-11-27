# Make a request

The client unwraps successful `data` and throws `RpcError` for structured errors.
It does not bypass server middleware or validate application data schemas locally.

```sh
npm install @cellsweb/rpc-client@2.0.0
```

```ts
--8<-- "docs/examples/client.ts"
```

| API / option | Default / behavior |
|---|---|
| `createRpcClient(config)` / `new RpcClient(config)` | baseUrl required |
| `client.request<TData,TVariables>(options)` | resolves dynamic defaults, sends one request, returns data |
| `client.getConfig()` | returns configured values; no supported setConfig API |
| `rawRpcRequest<TData>(options)` | direct call without a client instance |
| `rpcEndpoint` | `/rpc`; a baseUrl already containing a non-root path is honored by URL resolution |
| `defaultHeaders`, `defaultBody` | object or sync/async getter per client request |
| request `headers` | overrides same-key defaults; avoid differently cased duplicate names |
| `timeoutMs` | 30000; request override wins |
| `fetchFn` | global fetch; browser multipart honors it |
| `multipart` | false; explicitly opt in for file requests |
| `signal` | optional cancellation; composed with timeout |

Default-body merging is shallow and applies when both defaultBody and data are
plain objects: request fields win. Explicit arrays/scalars/null stay intact.
Omitted data uses defaultBody (or `{}`); this is not a server context mechanism.

Credential example: configure `defaultHeaders: () => ({ authorization:
'Bearer '+sessionStorage.getItem('apiToken') })` only after your application has
stored a valid token; do not use it unchanged for missing tokens or SSR.
Never put credentials in defaultBody or middleware option JSON.

[Complete client options/methods](reference/client.md) · [Errors/abort](client-errors.md) ·
[Multipart](uploads.md) · [React](react.md) · [Native differences](react-native.md).

## Request flow

```mermaid
sequenceDiagram
    participant A as Application
    participant C as RPC client
    participant T as Fetch or native XHR
    participant S as Server
    A->>C: request(options with namespace, functionName, data)
    C->>C: Merge headers and build envelope/FormData
    C->>T: Send with deadline/cancellation
    T->>S: POST /rpc
    S-->>T: Structured RPC envelope
    T-->>C: Response bytes
    C->>C: Validate response envelope
    C-->>A: data or RpcError
```
