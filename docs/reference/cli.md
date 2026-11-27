# CLI flag, prompt and scaffolding inventory

Source-generated identifiers, signatures and declaration defaults from published 2.0.0.
Applied constructor defaults are explicitly annotated; read the linked task guide
before treating a declaration-only option as an active runtime feature.

[Task guides](../recipes.md) · [Configuration](../configuration.md) · [Download inventory](api-inventory.json)

The [CLI task guide](../cli.md) gives commands and validated values. Forwarded external compiler/test flags are not new framework APIs.

## --framework

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---framework"></a><code>--framework</code><br><code>CLI flag; see argument parser</code> | node<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L80) |

## --name

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | target directory basename<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L101) |
| <a id="packages-rpc-core-bin-create-function-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L554) |
| <a id="packages-rpc-core-bin-create-middleware-js---name"></a><code>--name</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L223) |

## --no-install

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---no-install"></a><code>--no-install</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L98) |

## --non-interactive

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---non-interactive"></a><code>--non-interactive</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L94) |

## --pm

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---pm"></a><code>--pm</code><br><code>CLI flag; see argument parser</code> | pnpm<br>optional; supported package-manager names | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L112) |

## --skip-install

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---skip-install"></a><code>--skip-install</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L97) |

## --yes

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js---yes"></a><code>--yes</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L93) |

## -f

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--f"></a><code>-f</code><br><code>CLI flag; see argument parser</code> | node<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L80) |
| <a id="packages-rpc-core-bin-crpc-js--f"></a><code>-f</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/crpc.js#L156) |

## -n

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | target directory basename<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L101) |
| <a id="packages-rpc-core-bin-create-function-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L554) |
| <a id="packages-rpc-core-bin-create-middleware-js--n"></a><code>-n</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L223) |

## -y

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-create-cellsweb-rpc-api-bin-create-js--y"></a><code>-y</code><br><code>CLI flag; see argument parser</code> | false<br>optional flag | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L92) |

## --batch

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---batch"></a><code>--batch</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L548) |
| <a id="packages-rpc-core-bin-create-middleware-js---batch"></a><code>--batch</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L219) |

## --contentType

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---contenttype"></a><code>--contentType</code><br><code>CLI flag; see argument parser</code> | json<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L556) |

## --dir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---dir"></a><code>--dir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L561) |
| <a id="packages-rpc-core-bin-create-middleware-js---dir"></a><code>--dir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L227) |

## --file

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---file"></a><code>--file</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L550) |
| <a id="packages-rpc-core-bin-create-middleware-js---file"></a><code>--file</code><br><code>CLI flag; see argument parser</code> | undefined<br>optional alternative to single-item mode; file wins | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L221) |

## --functionsDir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---functionsdir"></a><code>--functionsDir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L561) |

## --middlewares

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---middlewares"></a><code>--middlewares</code><br><code>CLI flag; see argument parser</code> | &#91;&#93;<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L559) |

## --namespace

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---namespace"></a><code>--namespace</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L552) |

## --ns

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-function-js---ns"></a><code>--ns</code><br><code>CLI flag; see argument parser</code> | none<br>required in single-item mode; aliases and batch/file mode supported | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L552) |

## --description

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js---description"></a><code>--description</code><br><code>CLI flag; see argument parser</code> | undefined; generated fallback: Enforces security policies or request transformations for NAME<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L225) |

## --middlewaresDir

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js---middlewaresdir"></a><code>--middlewaresDir</code><br><code>CLI flag; see argument parser</code> | detected project functions/middleware directory<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L227) |

## -d

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-create-middleware-js--d"></a><code>-d</code><br><code>CLI flag; see argument parser</code> | undefined; generated fallback: Enforces security policies or request transformations for NAME<br>optional | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L225) |

## --coverage

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-crpc-js---coverage"></a><code>--coverage</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/crpc.js#L193) |

## --watch

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="packages-rpc-core-bin-crpc-js---watch"></a><code>--watch</code><br><code>CLI flag; see argument parser</code> | command-specific<br>internal forwarding, not a CoreRpcOptions key | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/crpc.js#L140) |

## &quot;Target directory&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-145"></a><code>&quot;Target directory&quot;</code><br><code>Interactive prompt</code> | &quot;./api&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L145) |

## &quot;Package name&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-162"></a><code>&quot;Package name&quot;</code><br><code>Interactive prompt</code> | defaultName<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L162) |

## &quot;Package manager  &#91;npm / pnpm / yarn / bun&#93;&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-164"></a><code>&quot;Package manager  &#91;npm / pnpm / yarn / bun&#93;&quot;</code><br><code>Interactive prompt</code> | &quot;pnpm&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L164) |

## &quot;Choose framework &#91;1/2/3/4/5/6/7&#93;&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-create-cellsweb-rpc-api-bin-create-js-178"></a><code>&quot;Choose framework &#91;1/2/3/4/5/6/7&#93;&quot;</code><br><code>Interactive prompt</code> | &quot;1&quot;<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/create-cellsweb-rpc-api/bin/create.js#L178) |

## &quot;Select namespace&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-632"></a><code>&quot;Select namespace&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L632) |

## &quot;New namespace&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-640"></a><code>&quot;New namespace&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L640) |

## label

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-659"></a><code>label</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L659) |
| <a id="prompt-packages-rpc-core-bin-create-middleware-js-295"></a><code>label</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L295) |

## &quot;Input Content-Type&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-684"></a><code>&quot;Input Content-Type&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L684) |

## &quot;Select middlewares&quot;

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="prompt-packages-rpc-core-bin-create-function-js-698"></a><code>&quot;Select middlewares&quot;</code><br><code>Interactive prompt</code> | no explicit preselection<br>TTY interactive mode; flags bypass prompts | See type and linked source; application/native-only semantics are not inferred from a name. [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L698) |

## BatchFunctionSpec

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="cli-batch-batchfunctionspec-namespace"></a><code>BatchFunctionSpec.namespace</code><br><code>string</code> | none<br>required (or ns) | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-ns"></a><code>BatchFunctionSpec.ns</code><br><code>string</code> | none<br>alias of namespace | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-name"></a><code>BatchFunctionSpec.name</code><br><code>string</code> | none<br>required (or fn/functionName) | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-fn"></a><code>BatchFunctionSpec.fn</code><br><code>string</code> | none<br>alias of name | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-functionname"></a><code>BatchFunctionSpec.functionName</code><br><code>string</code> | none<br>alias of name | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-contenttype"></a><code>BatchFunctionSpec.contentType</code><br><code>json &#124; multipart &#124; application/json &#124; multipart/form-data</code> | json<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-type"></a><code>BatchFunctionSpec.type</code><br><code>string</code> | json<br>alias of contentType | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-middlewares"></a><code>BatchFunctionSpec.middlewares</code><br><code>string&#91;&#93;</code> | &#91;&#93;<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-description"></a><code>BatchFunctionSpec.description</code><br><code>string</code> | generated function description<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |
| <a id="cli-batch-batchfunctionspec-targetdir"></a><code>BatchFunctionSpec.targetDir</code><br><code>string</code> | detected functions directory<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-function.js#L505) |

## BatchMiddlewareSpec

| Identifier / signature | Default / requirement | Behavior / source |
|---|---|---|
| <a id="cli-batch-batchmiddlewarespec-name"></a><code>BatchMiddlewareSpec.name</code><br><code>string</code> | none<br>required | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L194) |
| <a id="cli-batch-batchmiddlewarespec-description"></a><code>BatchMiddlewareSpec.description</code><br><code>string</code> | Enforces security policies or request transformations for NAME<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L194) |
| <a id="cli-batch-batchmiddlewarespec-targetdir"></a><code>BatchMiddlewareSpec.targetDir</code><br><code>string</code> | detected middleware directory<br>optional | JSON field accepted by the CLI batch/file parser; not an importable TypeScript interface [source](https://github.com/CellsWeb/crpc-node/blob/069786381fba776dd4cc1c88d4fcf8d171270e2f/packages/rpc-core/bin/create-middleware.js#L194) |
