import { defineMiddlewares } from "@cellsweb/rpc-core";
export const middlewares = defineMiddlewares([
  { name: "tenantResolver", options: { fallbackTenant: "demo" } },
  { name: "requestMeta", options: {} },
]);
