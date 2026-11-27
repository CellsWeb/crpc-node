# Authenticate and authorize a call

Authentication verifies credentials; authorization checks the verified actor's
permission. Both belong to server-owned middleware.

Use the complete [apiKey middleware](middlewares.md). Generate a development key:

```sh
export APP_API_TOKEN="$(openssl rand -hex 32)"
npm run dev
# In a terminal with the same application token, call a protected function:
curl http://localhost:4000/rpc -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $APP_API_TOKEN" \
  -d '{"namespace":"public","functionName":"hello","data":{"name":"Ada"}}'
```

Attach `apiKey` to `hello` before this call. `APP_API_TOKEN` is read by this recipe's
middleware, not a built-in framework configuration key. For user accounts replace
the service-key verifier with your actual session/identity integration.

| Responsibility | Correct boundary |
|---|---|
| Credentials | headers → middleware verification |
| Actor / roles | state created by the verifier in context |
| Permissions | later middleware or the handler using verified context |
| Documentation | global docs configuration; no authentication effect |
| Remote `skipMiddlewares` / `context` JSON | Cannot establish trusted identity |

Application errors keep HTTP 200 by default. Check `status/code`, not just the
HTTP status. [Client credential headers](client.md) · [CORS/proxies](security-configuration.md).
