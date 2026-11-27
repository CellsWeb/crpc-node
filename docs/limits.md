# Bound requests and own temporary resources


```sh
MAX_JSON_BODY_BYTES=1048576 MAX_UPLOAD_FILE_BYTES=1000000 API_REQUEST_TIMEOUT_MS=30000 npm run dev
```

| Core intake control | Default | Meaning |
|---|---:|---|
| MAX_JSON_BODY_BYTES | 1,048,576 | received JSON bytes |
| MAX_MULTIPART_BYTES | 25,000,000 | decoded multipart field/file budget |
| multipart wire allowance | 2,496,000 additional bytes | finite allowance for headers/delimiters; not an unlimited stream |
| MAX_UPLOAD_FILE_BYTES | 10,000,000 | global single-file budget; schema can be stricter |
| multipart file/field/part caps | 20 /100 /150 | Fetch implementation; native Busboy also has finite parser caps |
| field budget | 1,048,576 | bytes per multipart field |
| API_REQUEST_TIMEOUT_MS | 30,000 | cooperative execution deadline |
| API_WORKER_MAX_QUEUE_SIZE | 1000 | waiting worker tasks; queue_full when exhausted |

Raw Node and Fetch enforce actual byte counts; a declared Content-Length is not
proof of safety. Fastify's plugin integrates a bounded JSON parser and raw multipart
stream. An upstream Express/body parser still needs its own limit: the engine
cannot undo buffering before it owns intake.

Handlers ignoring cancellation can keep resources until actual settlement. Worker
cancellation retires work; cleanup does not authorize unsafe mutation replay.

## File ownership

| Resource | Who releases it? |
|---|---|
| Incoming framework temporary upload | framework after execution actually settles |
| Caller-created in-process file | caller, unless deliberately handed to a tracking owner |
| Persisted application copy | application storage lifecycle |
| Reader opened by a handler | handler must close it |

Persist/copy before returning. Do not hand temporary paths to unrelated background
work or manually double-clean framework files. [Uploads](uploads.md) ·
[All defaults](reference/limits.md) · [Troubleshooting](troubleshooting.md).

`API_REQUEST_TIMEOUT_MS=30000` is the server deadline default. A finite value
`<=0` disables its timer; a non-finite value falls back to 30000 ms. A deadline
cannot forcibly interrupt synchronous or uncooperative application code.
