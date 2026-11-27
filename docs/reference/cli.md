# CLI flag, prompt and scaffolding inventory

Source-generated identifiers, signatures and declaration defaults from the verified
scaffolder-safety revision. Public API signatures remain compatible with v2.0.0.
Applied constructor defaults are explicitly annotated; read the linked task guide
before treating a declaration-only option as an active runtime feature.

[Task guides](../recipes.md) · [Configuration](../configuration.md) · [Download inventory](api-inventory.json)

The [CLI task guide](../cli.md) gives commands and validated values. Forwarded external compiler/test flags are not new framework APIs.

## --framework

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---framework"></a><code>--framework</code><br><code>CLI flag; see argument parser</code> | node<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L79) |

## --name

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | target directory basename<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L100) |
| <a id="packages-rpc-core-bin-create-function-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L553) |
| <a id="packages-rpc-core-bin-create-middleware-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L223) |

## --no-install

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---no-install"></a><code>--no-install</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L97) |

## --non-interactive

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---non-interactive"></a><code>--non-interactive</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L93) |

## --pm

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---pm"></a><code>--pm</code><br><code>CLI flag; see argument parser</code> | pnpm<br>optional; supported package-manager names | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L111) |

## --skip-install

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---skip-install"></a><code>--skip-install</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L96) |

## --yes

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---yes"></a><code>--yes</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L92) |

## -f

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--f"></a><code>-f</code><br><code>CLI flag; see argument parser</code> | node<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L79) |
| <a id="packages-rpc-core-bin-crpc-js--f"></a><code>-f</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/crpc.js#L156) |

## -n

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | target directory basename<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L100) |
| <a id="packages-rpc-core-bin-create-function-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L553) |
| <a id="packages-rpc-core-bin-create-middleware-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L223) |

## -y

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--y"></a><code>-y</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L91) |

## --batch

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---batch"></a><code>--batch</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L547) |
| <a id="packages-rpc-core-bin-create-middleware-js---batch"></a><code>--batch</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L219) |

## --contentType

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---contenttype"></a><code>--contentType</code><br><code>CLI flag; see argument parser</code> | json<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L555) |

## --dir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---dir"></a><code>--dir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L560) |
| <a id="packages-rpc-core-bin-create-middleware-js---dir"></a><code>--dir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L227) |

## --file

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---file"></a><code>--file</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L549) |
| <a id="packages-rpc-core-bin-create-middleware-js---file"></a><code>--file</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L221) |

## --functionsDir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---functionsdir"></a><code>--functionsDir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L560) |

## --middlewares

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---middlewares"></a><code>--middlewares</code><br><code>CLI flag; see argument parser</code> | &#91;&#93;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L558) |

## --namespace

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---namespace"></a><code>--namespace</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L551) |

## --ns

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---ns"></a><code>--ns</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L551) |

## --description

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js---description"></a><code>--description</code><br><code>CLI flag; see argument parser</code> | undefined; generated fallback: Enforces security policies or request transformations for NAME<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L225) |

## --middlewaresDir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js---middlewaresdir"></a><code>--middlewaresDir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L227) |

## -d

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js--d"></a><code>-d</code><br><code>CLI flag; see argument parser</code> | undefined; generated fallback: Enforces security policies or request transformations for NAME<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L225) |

## --coverage

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-crpc-js---coverage"></a><code>--coverage</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/crpc.js#L193) |

## --watch

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-crpc-js---watch"></a><code>--watch</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/crpc.js#L140) |

## &quot;Target directory&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-144"></a><code>&quot;Target directory&quot;</code><br><code>Interactive prompt</code> | &quot;./api&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L144) |

## &quot;Package name&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-165"></a><code>&quot;Package name&quot;</code><br><code>Interactive prompt</code> | defaultName<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L165) |

## &quot;Package manager  &#91;npm / pnpm / yarn / bun&#93;&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-167"></a><code>&quot;Package manager  &#91;npm / pnpm / yarn / bun&#93;&quot;</code><br><code>Interactive prompt</code> | &quot;pnpm&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L167) |

## &quot;Choose framework &#91;1/2/3/4/5/6/7&#93;&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-181"></a><code>&quot;Choose framework &#91;1/2/3/4/5/6/7&#93;&quot;</code><br><code>Interactive prompt</code> | &quot;1&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/create-cellsweb-rpc-api/bin/create.js#L181) |

## &quot;Select namespace&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-633"></a><code>&quot;Select namespace&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L633) |

## &quot;New namespace&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-641"></a><code>&quot;New namespace&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L641) |

## label

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-660"></a><code>label</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L660) |
| <a id="prompt-packages-rpc-core-bin-create-middleware-js-296"></a><code>label</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L296) |

## &quot;Input Content-Type&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-677"></a><code>&quot;Input Content-Type&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L677) |

## &quot;Select middlewares&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-691"></a><code>&quot;Select middlewares&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L691) |

## BatchFunctionSpec

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="cli-batch-batchfunctionspec-namespace"></a><code>BatchFunctionSpec.namespace</code><br><code>string</code> | none<br>required (or ns) | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-ns"></a><code>BatchFunctionSpec.ns</code><br><code>string</code> | none<br>alias of namespace | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-name"></a><code>BatchFunctionSpec.name</code><br><code>string</code> | none<br>required (or fn/functionName) | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-fn"></a><code>BatchFunctionSpec.fn</code><br><code>string</code> | none<br>alias of name | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-functionname"></a><code>BatchFunctionSpec.functionName</code><br><code>string</code> | none<br>alias of name | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-contenttype"></a><code>BatchFunctionSpec.contentType</code><br><code>json &#124; multipart &#124; application/json &#124; multipart/form-data</code> | json<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-type"></a><code>BatchFunctionSpec.type</code><br><code>string</code> | json<br>alias of contentType | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-middlewares"></a><code>BatchFunctionSpec.middlewares</code><br><code>string&#91;&#93;</code> | &#91;&#93;<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-description"></a><code>BatchFunctionSpec.description</code><br><code>string</code> | generated function description<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-targetdir"></a><code>BatchFunctionSpec.targetDir</code><br><code>string</code> | detected functions directory<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-function.js#L505) |

## BatchMiddlewareSpec

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="cli-batch-batchmiddlewarespec-name"></a><code>BatchMiddlewareSpec.name</code><br><code>string</code> | none<br>required | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L194) |
| <a id="cli-batch-batchmiddlewarespec-description"></a><code>BatchMiddlewareSpec.description</code><br><code>string</code> | Enforces security policies or request transformations for NAME<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L194) |
| <a id="cli-batch-batchmiddlewarespec-targetdir"></a><code>BatchMiddlewareSpec.targetDir</code><br><code>string</code> | detected middleware directory<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/d0d8e01e8dc76aa4326e56e4f92afa6b9f0e4be0/packages/rpc-core/bin/create-middleware.js#L194) |
