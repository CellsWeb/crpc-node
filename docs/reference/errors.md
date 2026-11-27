# Error codes and optional HTTP mapping

Default handled application errors use HTTP200. useHttpStatusCodes=true enables
these mappings; it does not change the envelope or turn transport failures into
successful application calls.

| ErrorCode member | Wire code | Opt-in HTTP |
|---|---|---:|
| INVALID_CONTENT_TYPE | invalid_content_type | 400 |
| INVALID_BODY | invalid_body | 400 |
| FUNCTION_NOT_FOUND | function_not_found | 404 |
| VALIDATION_ERROR | validation_error | 400 |
| UNAUTHORIZED | unauthorized | 401 |
| FORBIDDEN | forbidden | 403 |
| CONFLICT | conflict | 409 |
| RATE_LIMITED | rate_limited | 429 |
| SCHEMA_MISMATCH | schema_mismatch | 500 |
| INTERNAL_ERROR | internal_error | 500 |
| TIMEOUT | timeout | 504 |
| PAYLOAD_TOO_LARGE | payload_too_large | 413 |
| QUEUE_FULL | queue_full | 503 |

The SDK additionally reports aborted, timeout, network_error, parse_error, configuration_error and
protocol_error. Those describe client/transport failures, not newly invented server
ErrorCode members. [Error handling](../errors.md) · [Client failures](../client-errors.md).
