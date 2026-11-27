# React provider, queries and mutations

Keep the client stable and put hooks below RpcProvider. This complete component
calls the quickstart hello function and handles loading, errors and manual calls.

```tsx
--8<-- "docs/examples/react.tsx"
```

| Hook / provider | Options | Result |
|---|---|---|
| RpcProvider | client, or baseUrl plus client config; children required | Context for descendants |
| useRpcClient() | none | Provider's client; throws outside provider |
| useRpcQuery | request options, enabled=true, onSuccess/onError | data, loading, error, refetch(data?, headers?, signal?) |
| useRpcMutation | namespace/functionName required; request defaults/callbacks | mutate(data?, headers?, signal?), loading, error, reset() |

## Query identity is not a shared cache

No cacheTime, staleTime, invalidation API, deduplicated shared cache or polling
option exists. Queries automatically run when enabled and identity changes.
Primitive types remain distinct; object key order is normalized; array order matters.
Missing object values follow JSON omission semantics. File/Blob references use cheap
identity, not content hashing. Reuse the same binary reference when appropriate.
Inline query callbacks do not themselves refetch; the latest committed callback
handles completion. Latest request owns visible state. Strict Mode can start and
cancel an initial development request; it does not promise one network attempt.

`refetch` and `mutate` return promises; handle rejection when calling them from
UI events. Query unmount cancels owned work. Mutation hooks do not expose a query
cache, automatic refetch or the same unmount/state concurrency guarantees as queries.
`reset` clears mutation state; it does not roll back or cancel a server mutation.

[Every hook option](reference/react.md) · [Client errors](client-errors.md) ·
[React Native](react-native.md) · [Source lifecycle tests](https://github.com/CellsWeb/crpc-node/blob/main/packages/rpc-client/src/react/query-lifecycle.test.ts).
