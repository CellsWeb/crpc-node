# Function module export inventory

Source-generated identifiers, signatures and declaration defaults from the verified
scaffolder-safety revision. Public API signatures remain compatible with v2.0.0.
Applied constructor defaults are explicitly annotated; read the linked task guide
before treating a declaration-only option as an active runtime feature.

[Task guides](../recipes.md) · [Configuration](../configuration.md) · [Download inventory](api-inventory.json)

## metadata

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-metadata"></a><code>metadata</code><br><code>FunctionMetadata</code> | {}<br>optional | description, tags, deprecated; isPublic ignored; metadata.worker does not enable worker dispatch [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L30) |

## contentType

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-contenttype"></a><code>contentType</code><br><code>application/json &#124; multipart/form-data</code> | application/json<br>optional | Function content-type contract [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L31) |

## inputSchema

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-inputschema"></a><code>inputSchema</code><br><code>TSchema &#124; undefined</code> | undefined<br>optional | Validates input [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L35) |

## outputSchema

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-outputschema"></a><code>outputSchema</code><br><code>TSchema &#124; undefined</code> | undefined<br>optional | Validates output [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L36) |

## headersSchema

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-headersschema"></a><code>headersSchema</code><br><code>TSchema &#124; undefined</code> | undefined<br>optional | Validates function headers [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L34) |

## worker

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-worker"></a><code>worker</code><br><code>boolean</code> | false<br>optional | Module-level execution flag; run-module export wins over constants [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L15) |

## middlewares

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-middlewares"></a><code>middlewares</code><br><code>MiddlewareOptionEntry&#91;&#93;</code> | &#91;&#93;<br>optional | Legacy constants/run attachment; companion middlewares module takes precedence [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L33) |

## run

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="module-run"></a><code>run</code><br><code>(input, context) =&gt; Promise&lt;unknown&gt;</code> | required<br>required | run export, default function or default.run are accepted by discovery [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/src/registry.ts#L37) |
