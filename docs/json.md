# JSON shapes, optional fields and null

The envelope is an object; its `data` can be an object, array, scalar or null if
the registered schema accepts that shape.

```json
{"namespace":"public","functionName":"echo","data":[1,[true,null],"text"]}
```

| HTTP JSON input | Handler/validation input |
|---|---|
| `data:{}` | empty object |
| omitted `data` | empty object (legacy HTTP default) |
| `data:null` | explicit null |
| `data:[]`, string, number, boolean | preserved shape |
| missing optional object property | absent; schema default may supply it |
| null for a non-nullable property | validation error |

Do not send non-JSON values such as BigInt, cycles, functions or file objects in
JSON. TypeScript generics are not runtime validation. Numbers beyond JavaScript's
safe integer range need an application representation such as decimal strings.
[Go differences](https://cellsweb.github.io/crpc-go/schemas/) remain intentional;
optional/missing/null are not identical schema concepts in the two runtimes.

[Schema guide](schemas.md) · [Client](client.md) · [Protocol details](internals/protocol.md).
