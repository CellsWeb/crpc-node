# Five-minute quickstart

Create a server, call its generated hello function, then change the response.

## 1. Run

```sh
npm create cellsweb-rpc-api@2.0.0 my-api -- --framework=node --pm=npm --yes
cd my-api
npm run dev
```

## 2. Call from another terminal

```sh
curl http://localhost:4000/rpc -H 'Content-Type: application/json' \
  -d '{"namespace":"public","functionName":"hello","data":{"name":"Ada"}}'
```

The response contains `status:"ok"` and `data.greeting:"Hello, Ada!"`, plus metadata.
An invalid input returns a structured error with HTTP 200 by default.

## 3. Change a function

Edit `src/functions/public/hello/run.ts`. The function's input/output contracts are
next to it in `constants.ts`; middleware attachments are in `middlewares.ts`.

```sh
npm run typecheck
npm test
npm run build
```

## 4. Call from TypeScript

Install the client in your frontend (`npm install @cellsweb/rpc-client@2.0.0`):

```ts
--8<-- "docs/examples/client.ts"
```

| Next task | Guide |
|---|---|
| Add a new operation | [First function](functions.md) |
| Require credentials | [Authentication](authentication.md) |
| Upload files | [Uploads](uploads.md) |
| React UI | [Provider and hooks](react.md) |

Common mistakes: do not mount a global multipart/body parser ahead of the RPC
handler without its own limits. `isPublic` does not provide authentication.
