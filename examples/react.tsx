import React from "react";
import { createRpcClient } from "@cellsweb/rpc-client";
import { RpcProvider, useRpcQuery, useRpcMutation } from "@cellsweb/rpc-client/react";
const client = createRpcClient({ baseUrl: "http://localhost:4000" });
function Greeting() {
  const query = useRpcQuery<{ greeting: string }, { name: string }>({
    namespace: "public", functionName: "hello", data: { name: "Ada" },
    onSuccess: value => console.log(value.greeting),
  });
  const mutation = useRpcMutation<{ greeting: string }, { name: string }>({
    namespace: "public", functionName: "hello",
  });
  return <section>
    {query.loading ? "Loading…" : query.data?.greeting}
    {query.error ? <p role="alert">{String(query.error)}</p> : null}
    <button onClick={() => { void query.refetch().catch(() => {}); }}>Refetch</button>
    <button disabled={mutation.loading} onClick={() => { void mutation.mutate({ name: "Grace" }).catch(() => {}); }}>Greet Grace</button>
    {mutation.error ? <p role="alert">{String(mutation.error)}</p> : null}
  </section>;
}
export default function App() { return <RpcProvider client={client}><Greeting /></RpcProvider>; }
