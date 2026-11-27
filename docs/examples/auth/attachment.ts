import { defineMiddlewares } from "@cellsweb/rpc-core";
export const middlewares = defineMiddlewares([
  { name: "apiKey", options: { role: "writer" } },
]);
