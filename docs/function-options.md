# Function metadata and execution options

Export contracts from constants.ts. Metadata describes the operation; it does not
grant execution permission or control documentation visibility.

```ts
export const metadata = {
  description: 'Create a catalog item',
  tags: ['catalog'],
  deprecated: false,
};
export const contentType = 'application/json';
```

| Export/field | Default | Effect |
|---|---|---|
| metadata.description | omitted | human-readable detail |
| metadata.tags | omitted | documentation classification |
| metadata.deprecated | omitted/false | documentation annotation; not execution blocking |
| metadata.isPublic | ignored | deprecated compatibility only; do not generate it |
| metadata.worker | not a dispatch flag | use module-level worker |
| contentType | application/json | JSON or multipart/form-data intake contract |
| inputSchema / outputSchema | omitted | validate input/result when supplied |
| headersSchema | omitted | function header validation |
| worker | false | module-level worker execution opt-in |
| middlewares | [] | ordered attachment names and server-owned options |

The run module takes precedence over constants for these exports; a dedicated
middlewares.ts attachment module takes precedence over legacy run/constants
attachments. Keep one definition per concern to avoid confusing overrides.

[Complete export reference](reference/contracts.md) · [Handler/context](context.md) ·
[Worker limits](workers.md) · [Global docs controls](interactive-docs.md).
