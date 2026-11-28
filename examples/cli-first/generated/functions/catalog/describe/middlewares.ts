/**
 * functions/catalog/describe/middlewares.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * FUNCTION MIDDLEWARE PIPELINE
 *
 * Declarative list of central middlewares executed in order before run().
 */

import { defineMiddlewares } from "@cellsweb/rpc-core";

export const middlewares = defineMiddlewares([
  { name: "tenantResolver", options: {} },
  { name: "requestMeta", options: {} },
]);
