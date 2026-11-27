# CLI-first quickstart

[Scaffolder release availability](cli.md#release-availability): the integrated refusal
behavior is not in historical v2.0.0. These guides must follow the fixed tools.

Generate an application, create middleware and a function, then edit its business logic.

## 1. Generate the application

```sh
npm create cellsweb-rpc-api@latest my-api -- --framework=node --pm=npm --yes
cd my-api
```

## 2. Generate middleware

```sh
npm run create:middleware
# Enter tenantResolver.
npm run create:middleware
# Enter requestMeta.
```

These are your ordinary application functions. Neither name has special framework
privileges. The starter auth/rateLimit/storage files are separate editable examples.

## 3. Generate a function

```sh
npm run create:function
```

| Prompt | Choose |
|---|---|
| Namespace | Select/create catalog |
| Function name | describe; an existing target causes refusal and a nonzero exit |
| Input Content-Type | application/json; multipart is the other supported choice |
| Select middlewares | tenantResolver first, then requestMeta |

The wizard generates constants.ts, run.ts, test.ts and, when attachments are selected,
middlewares.ts. Names/ordering are not output-type dependency declarations: inspect
the generated list if one middleware consumes another's context.

For automation, the equivalent is:

```sh
npm run create:function -- --ns catalog --name describe --contentType json --middlewares tenantResolver,requestMeta
```

Use this **instead of** interactive creation, with a fresh final target. Interactive,
flag, batch/file and SDK modes all refuse an existing target, even when empty.
Manually review, remove or rename it; there is no force/overwrite option.
[Release availability](cli.md#release-availability).

## 4. Run and call the generated function

```sh
npm run dev
```

```sh
curl http://localhost:4000/rpc -H 'Content-Type: application/json' \
  -d '{"namespace":"catalog","functionName":"describe","data":{"example":"hello"}}'
```

Before customization, the generated handler returns `data.result:"hello"`.
To consume application context, follow [middleware customization](middlewares.md),
then [edit the generated handler](functions.md). The worked two-stage example returns
`data.result:"tenant:demo -> hello"`.

```sh
npm run typecheck
npm test
npm run build
```

Update generated tests when changing their contracts. [File tree](project-structure.md) ·
[All CLI flags](cli.md) · [Optional application recipes](recipes.md).
