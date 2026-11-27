# Configure the Node/Bun server

```ts
import { CoreRPC } from '@cellsweb/rpc-core';
export const app = new CoreRPC({
  port: 4000, host: '127.0.0.1', rpcEndpoint: '/rpc',
  docs: false, cors: false,
});
```

| CoreRpcOptions | Default / precedence |
|---|---|
| functionsDir / middlewaresDir | src/functions /src/middlewares |
| port / host | explicit → API_PORT/API_HOST →4000 /0.0.0.0 |
| rpcEndpoint / docsEndpoint / healthEndpoint | explicit → API_RPC_ENDPOINT/API_DOCS_ENDPOINT/API_HEALTH_ENDPOINT →/rpc /docs /health |
| docs | explicit → nonproduction true; production exact API_DOCS_ENABLED="true" |
| strict | production true, otherwise false |
| trustProxy / trustedProxies | false /[] |
| useHttpStatusCodes | false |
| cors | true; explicit policy required for credentials |
| onTelemetry | declared option, currently not retained by the constructor; see source limitation below |

**Telemetry limitation in 2.0.0:** CoreRPC drops the declared onTelemetry constructor
option; there is no public addTelemetryHook method. Low-level handleApiRequest /
handleWebRpcRequest options accept a hook for custom integrations. Do not copy a
constructor example assuming that callbacks fire. This documentation task does not
change runtime behavior.

The generated `src/env.ts` additionally loads dotenv, converts/validates values and
passes explicit server options. Its docs expression enables development docs even
when API_DOCS_ENABLED=false; explicit application docs:false disables them. Its
boolean parser trims/case-folds true/false/1/0 and defaults invalid values to false.
Raw constructor production docs checks only exact lowercase "true".

[Every field/method](reference/core.md) · [Every environment key](reference/environment.md).
