# Handle errors, aborts and timeouts

Catch RpcError and inspect its code. HTTP 200 can still contain an application error.

```ts
import { createRpcClient, RpcError } from '@cellsweb/rpc-client';
const client = createRpcClient({ baseUrl: 'http://localhost:4000' });
const controller = new AbortController();
const pending = client.request({ namespace: 'public', functionName: 'hello',
  data: { name: 'Ada' }, signal: controller.signal, timeoutMs: 1000 });
controller.abort();
try { await pending; } catch (error) {
  if (error instanceof RpcError) console.log(error.code); // aborted
}
```

| Code / field | Meaning |
|---|---|
| `configuration_error` | missing/blank baseUrl |
| application `code` | server error envelope; metadata/details are available |
| `aborted` | caller cancellation |
| `timeout` | client deadline |
| `network_error` | fetch/XHR transport failure |
| `parse_error` | response is not valid JSON |
| `protocol_error` | JSON is not a recognized RPC envelope |
| `status` | HTTP status (200 is legitimate for server application errors) |

Canceling waiting work is not transaction rollback. Do not automatically replay
mutations. Valid success data may be null or omitted; unknown envelopes are errors,
not successful undefined results. [All RpcError fields](reference/client.md).
