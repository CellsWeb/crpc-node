# Environment key inventory

Source-generated identifiers, signatures and declaration defaults from the verified
scaffolder-safety revision. Public API signatures remain compatible with v2.0.0.
Applied constructor defaults are explicitly annotated; read the linked task guide
before treating a declaration-only option as an active runtime feature.

[Task guides](../recipes.md) · [Configuration](../configuration.md) · [Download inventory](api-inventory.json)

## API_DOCS_ENABLED

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_docs_enabled"></a><code>API_DOCS_ENABLED</code><br><code>process.env string &#124; undefined</code> | undefined; true outside production, production only exact &quot;true&quot;<br>optional | Exact string &quot;true&quot; in production; CoreRPC.docs overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L166) |
| <a id="env-generated-api_docs_enabled"></a><code>API_DOCS_ENABLED</code><br><code>Type.Optional(Type.Boolean({ default: false }))</code> | false<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L16) |

## API_DOCS_ENDPOINT

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_docs_endpoint"></a><code>API_DOCS_ENDPOINT</code><br><code>process.env string &#124; undefined</code> | /docs<br>optional | Path string; explicit CoreRPC.docsEndpoint overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L152) |

## API_HEALTH_ENDPOINT

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_health_endpoint"></a><code>API_HEALTH_ENDPOINT</code><br><code>process.env string &#124; undefined</code> | /health<br>optional | Path string; explicit CoreRPC.healthEndpoint overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L154) |

## API_HOST

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_host"></a><code>API_HOST</code><br><code>process.env string &#124; undefined</code> | 0.0.0.0<br>optional | Host string; explicit CoreRPC.host overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L162) |
| <a id="env-generated-api_host"></a><code>API_HOST</code><br><code>Type.Optional(Type.String({ default: &quot;0.0.0.0&quot; }))</code> | &quot;0.0.0.0&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L13) |

## API_LOG_LEVEL

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_log_level"></a><code>API_LOG_LEVEL</code><br><code>process.env string &#124; undefined</code> | silent in NODE_ENV=test or truthy VITEST; info otherwise<br>optional | Pino level name [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/logger.ts#L8) |
| <a id="env-generated-api_log_level"></a><code>API_LOG_LEVEL</code><br><code>Type.Optional(Type.String({ default: &quot;info&quot; }))</code> | &quot;info&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L15) |

## API_PORT

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_port"></a><code>API_PORT</code><br><code>process.env string &#124; undefined</code> | 4000<br>optional | Number-converted string; explicit CoreRPC.port overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L161) |
| <a id="env-generated-api_port"></a><code>API_PORT</code><br><code>Type.Optional(Type.Number({ default: 4000 }))</code> | 4000<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L12) |

## API_REQUEST_TIMEOUT_MS

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_request_timeout_ms"></a><code>API_REQUEST_TIMEOUT_MS</code><br><code>process.env string &#124; undefined</code> | 30000 ms<br>optional | Finite number; &lt;=0 disables; non-finite falls back to30000 [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/utils/execution.ts#L20) |
| <a id="env-generated-api_request_timeout_ms"></a><code>API_REQUEST_TIMEOUT_MS</code><br><code>Type.Optional(Type.Number({ default: 30000 }))</code> | 30000<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L14) |

## API_RPC_ENDPOINT

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_rpc_endpoint"></a><code>API_RPC_ENDPOINT</code><br><code>process.env string &#124; undefined</code> | /rpc<br>optional | Path string; explicit CoreRPC.rpcEndpoint overrides [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L150) |

## API_WORKER_MAX_QUEUE_SIZE

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-api_worker_max_queue_size"></a><code>API_WORKER_MAX_QUEUE_SIZE</code><br><code>process.env string &#124; undefined</code> | 1000<br>optional | Nonnegative safe integer; blank uses1000; invalid throws;0 no waiting [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/workers/worker-pool.ts#L123) |

## MAX_JSON_BODY_BYTES

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-max_json_body_bytes"></a><code>MAX_JSON_BODY_BYTES</code><br><code>process.env string &#124; undefined</code> | 1048576<br>optional | Finite nonnegative integer byte limit [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L703) |
| <a id="env-generated-max_json_body_bytes"></a><code>MAX_JSON_BODY_BYTES</code><br><code>Type.Optional(Type.Number({ default: 1_048_576 }))</code> | 1_048_576<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L18) |

## MAX_MULTIPART_BYTES

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-max_multipart_bytes"></a><code>MAX_MULTIPART_BYTES</code><br><code>process.env string &#124; undefined</code> | 25000000<br>optional | Decoded multipart byte budget; finite nonnegative integer [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/request/multipart.ts#L49) |
| <a id="env-generated-max_multipart_bytes"></a><code>MAX_MULTIPART_BYTES</code><br><code>Type.Optional(Type.Number({ default: 25_000_000 }))</code> | 25_000_000<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L19) |

## MAX_UPLOAD_FILE_BYTES

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-max_upload_file_bytes"></a><code>MAX_UPLOAD_FILE_BYTES</code><br><code>process.env string &#124; undefined</code> | 10000000<br>optional | Per-file byte budget; finite nonnegative integer [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/request/multipart.ts#L52) |
| <a id="env-generated-max_upload_file_bytes"></a><code>MAX_UPLOAD_FILE_BYTES</code><br><code>Type.Optional(Type.Number({ default: 10_000_000 }))</code> | 10_000_000<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L20) |

## NODE_ENV

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-node_env"></a><code>NODE_ENV</code><br><code>process.env string &#124; undefined</code> | undefined in raw core<br>optional | production enables strict/default docs guard; test affects logger [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/core-rpc.ts#L165) |
| <a id="env-generated-node_env"></a><code>NODE_ENV</code><br><code>Type.Optional(Type.Union(&#91; Type.Literal(&quot;development&quot;), Type.Literal(&quot;test&quot;), Type.Literal(&quot;production&quot;), &#93;, { default: &quot;development&quot; }))</code> | &quot;development&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L6) |

## RPC_FUNCTIONS_DIR

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-rpc_functions_dir"></a><code>RPC_FUNCTIONS_DIR</code><br><code>process.env string &#124; undefined</code> | undefined; scaffolder detects package/server, then src/functions<br>optional | CLI/scaffolder directory; not a CoreRPC.functionsDir replacement [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/scaffold.ts#L35) |

## RPC_MIDDLEWARES_DIR

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-rpc_middlewares_dir"></a><code>RPC_MIDDLEWARES_DIR</code><br><code>process.env string &#124; undefined</code> | undefined; scaffolder detects package/server, then src/middlewares<br>optional | CLI/scaffolder directory; not a CoreRPC.middlewaresDir replacement [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/scaffold.ts#L36) |

## TS_NODE_DEV

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-ts_node_dev"></a><code>TS_NODE_DEV</code><br><code>process.env string &#124; undefined</code> | undefined<br>optional | Truthy string signals source-TypeScript discovery mode [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L138) |

## UPLOAD_TMP_DIR

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-upload_tmp_dir"></a><code>UPLOAD_TMP_DIR</code><br><code>process.env string &#124; undefined</code> | os.tmpdir()/cellsweb-uploads<br>optional | Framework request-temporary path, not persisted UPLOAD_DIR [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/request/multipart.ts#L58) |
| <a id="env-generated-upload_tmp_dir"></a><code>UPLOAD_TMP_DIR</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L21) |

## VITEST

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-core-vitest"></a><code>VITEST</code><br><code>process.env string &#124; undefined</code> | undefined<br>optional | Truthy string: test logging/source discovery mode [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/logger.ts#L5) |

## S3_ACCESS_KEY

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_access_key"></a><code>S3_ACCESS_KEY</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L32) |

## S3_BUCKET

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_bucket"></a><code>S3_BUCKET</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L30) |

## S3_ENDPOINT

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_endpoint"></a><code>S3_ENDPOINT</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L34) |

## S3_PUBLIC_URL

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_public_url"></a><code>S3_PUBLIC_URL</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L35) |

## S3_REGION

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_region"></a><code>S3_REGION</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L31) |

## S3_SECRET_KEY

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-s3_secret_key"></a><code>S3_SECRET_KEY</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L33) |

## SENTRY_DSN

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-sentry_dsn"></a><code>SENTRY_DSN</code><br><code>Type.Optional(Type.String())</code> | undefined<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L37) |

## SERVER_URL

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-server_url"></a><code>SERVER_URL</code><br><code>Type.Optional(Type.String({ default: &quot;http://localhost:4000&quot; }))</code> | &quot;http://localhost:4000&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L28) |

## TELEMETRY_ENABLED

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-telemetry_enabled"></a><code>TELEMETRY_ENABLED</code><br><code>Type.Optional(Type.Boolean({ default: true }))</code> | true<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L38) |

## UPLOAD_DIR

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-upload_dir"></a><code>UPLOAD_DIR</code><br><code>Type.Optional(Type.String({ default: &quot;public/uploads&quot; }))</code> | &quot;public/uploads&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L27) |

## UPLOAD_MODE

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="env-generated-upload_mode"></a><code>UPLOAD_MODE</code><br><code>Type.Optional(Type.Union(&#91; Type.Literal(&quot;local&quot;), Type.Literal(&quot;s3&quot;), &#93;, { default: &quot;local&quot; }))</code> | &quot;local&quot;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/template/src/env.ts#L23) |
