import { createRpcClient, RpcError } from "@cellsweb/rpc-client";
const client = createRpcClient({ baseUrl: "http://localhost:4000" });
export async function greet() {
  try {
    const result = await client.request<{ greeting: string }, { name: string }>({
      namespace: "public", functionName: "hello", data: { name: "Ada" },
    });
    console.log(result.greeting); // Hello, Ada!
    return result;
  } catch (error) {
    if (error instanceof RpcError) console.error(error.code, error.message);
    throw error;
  }
}
