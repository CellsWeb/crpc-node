# Browser and React Native uploads

Use standard File/Blob in browsers. Native URI-file descriptors are serialized by
the native FormData bridge, not by reading device paths in JavaScript.

```ts
import { createRpcClient } from '@cellsweb/rpc-client';
const client = createRpcClient({ baseUrl: 'http://localhost:4000' });
// Obtain uri from the application's real document/image picker.
export function uploadPickedFile(uri: string) {
  return client.request({ namespace: 'media', functionName: 'upload', multipart: true,
    data: { files: [{ uri, name: 'greeting.txt', type: 'text/plain' }], count: 1, published: false } });
}
```

| Runtime/body | Transport / behavior |
|---|---|
| Browser standard FormData | configured fetchFn (even when XMLHttpRequest exists) |
| Native FormData exposing getParts + available XHR | XHR native bridge for URI descriptors |
| JSON | fetchFn/global fetch |
| Native custom fetchFn | not used by the native bridge multipart/XHR branch |

The picker is an application integration point; no picker API ships with this SDK.
Use a device-reachable server URL; a phone's localhost is the phone. Do not manually
set multipart Content-Type. No public upload-progress or credentials option exists
on RpcRequestOptions; browser credentials can be set inside a custom fetchFn.
Physical Hermes/device file I/O was not certified by the JS compatibility tests.
[Uploads](uploads.md) · [Client transport options](reference/client.md).
