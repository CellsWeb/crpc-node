# Upload files and file arrays

Declare multipart input, send routing fields before files, and persist any upload
you need after the request returns.

=== "constants.ts"

    ```ts
    --8<-- "docs/examples/upload/constants.ts"
    ```

=== "run.ts"

    ```ts
    --8<-- "docs/examples/upload/run.ts"
    ```

=== "Client"

    ```ts
    --8<-- "docs/examples/upload/client.ts"
    ```

Place the function at `src/functions/media/upload/` with an empty middleware list
or your required access middleware. For curl, create a real fixture first:

```sh
printf 'hello' > greeting.txt
curl http://localhost:4000/rpc \
  -H 'X-CRPC-Namespace: media' -H 'X-CRPC-Function: upload' \
  -F namespace=media -F functionName=upload -F count=1 -F published=false \
  -F 'files=@greeting.txt;type=text/plain'
```

| Choice | Contract |
|---|---|
| `File()` | One UploadedFile |
| `Files()` | Direct file array; single physical member normalizes to an array |
| maxSizeBytes / mimeTypes | Per-file schema limits |
| maxCount | Files array limit; not a meaningful File-only option |
| `toBuffer`, `createReadStream`, `toBlob` | Read a request-temporary Node UploadedFile |
| Header routing | Both headers present, and exactly match body text routing |
| Headerless fallback | namespace/functionName parts precede file parts |

The SDK accepts top-level files/direct arrays. Nested file-in-object structures are
rejected. Do not manually set Content-Type boundaries. File-array completion order
is not a stable upload-order guarantee. Empty files preserve0 bytes; Bun may use
`file` as the filename fallback. MIME sniffing is heuristic, not sanitization.

Native Node intake streams through Busboy. Fetch/Bun uses bounded Web intake and a
runtime formData parser; it does not promise end-to-end zero buffering. Auth runs
before reading a header-routed body, or before saving files on fallback. Temporary
files remain owned until execution actually settles, including cancellation.

[Limits](limits.md) · [Routing/upload diagram](architecture.md) · [Storage recipes](recipes.md).
