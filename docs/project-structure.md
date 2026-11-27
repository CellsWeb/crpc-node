# Find the file you need

```text
src/
  server.ts                  selected HTTP adapter / CoreRPC configuration
  env.ts                     generated dotenv + conversion + validation
  functions/public/hello/
    constants.ts             schemas and metadata
    middlewares.ts           ordered attachments
    run.ts                   application handler
    test.ts                  local regression tests
  middlewares/auth/
    constants.ts             docs, header schema, options schema
    run.ts                   credential verification / context
  utils/                     application-owned storage and helpers
```

| Change | File / API |
|---|---|
| Add an operation | `crpc create:function`; [function guide](functions.md) |
| Input/output type | function `constants.ts`; [schemas](schemas.md) |
| Access policy | middleware `run.ts` + function attachment |
| Port, CORS, endpoint | `src/server.ts`; [configuration](configuration.md) |
| Docs enabled/disabled | generated `env.ts` and server `docs` setting |
| File persistence | handler/storage helper before the request completes |
| Test credentials | test caller headers; [testing](testing.md) |

These generated application files are yours. They are not the SDK implementation.
[Contributor source map](internals/index.md) explains framework internals.
