# Configure CORS and trusted proxies

Trust the immediate socket peer explicitly before using forwarding headers.

```ts
import { CoreRPC } from '@cellsweb/rpc-core';
const app = new CoreRPC({
  cors: { origin: ['https://app.example.com'], credentials: true },
  trustProxy: true, trustedProxies: ['127.0.0.1/32', '::1/128'],
});
```

The origin is an example deployment address, not a running demo. Replace it with
your own frontend origin. Explicit options override core constructor environment
values. Fetch adapters must supply real peer metadata; headers alone cannot invent it.

| Setting | Effect |
|---|---|
| trust enabled, no trusted peers | does not trust arbitrary forwarded identity |
| untrusted socket peer | socket address is authoritative |
| trusted socket peer | inspect forwarded hops right-to-left; stop at nearest untrusted hop |
| malformed relevant identity | unknown, not a spoofed first header value |
| credentialed CORS + wildcard | rejected; use exact origins |

CORS is a browser access policy, not authentication or CSRF protection. Never turn
on universal proxy trust to make a rate-limit test pass. [Authentication](authentication.md) ·
[Configuration](configuration.md).
