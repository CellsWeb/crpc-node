import { createRpcClient } from "@cellsweb/rpc-client";
const client = createRpcClient({ baseUrl: "http://localhost:4000" });
export function upload() {
  return client.request({ namespace: "media", functionName: "upload", multipart: true,
    data: { files: [new File(["hello"], "greeting.txt", { type: "text/plain" })], count: 1, published: false } });
}
