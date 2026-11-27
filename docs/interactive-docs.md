# Enable or disable application API docs

This page describes the API application's renderer, separate from this MkDocs site.

```ts
const app = new CoreRPC({ docs: false }); // imported from @cellsweb/rpc-core
```

| Path (default) | Response when enabled |
|---|---|
| /docs | index |
| /docs/public/hello | function detail, including schemas |
| /docs/middlewares/apiKey | middleware detail, header/options schemas |
| unknown docs subpath | existing index fallback |

Custom docsEndpoint changes the prefix; query strings do not break Fetch routing.
No separate /docs/schema.json or OpenAPI export HTTP endpoint is promised by this
SDK. Schema information is embedded in the HTML; renderDocsHtml is a low-level helper.

Disabling docs removes the renderer's index/details/schema exposure. It does not
remove routes your application separately creates. All registered functions are
documented when docs is on; isPublic/IsPublic is deprecated and ignored. Neither
setting grants/denies execution. Middleware schemas render structural information,
not configured secret option values. Do not put secrets in descriptions/metadata.

[Configuration precedence](configuration.md) · [Authentication](authentication.md).
