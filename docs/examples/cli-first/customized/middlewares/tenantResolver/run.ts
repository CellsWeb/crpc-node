import type { Static } from "@sinclair/typebox";
import type { MiddlewareFn } from "@cellsweb/rpc-core";
import type { optionsSchema } from "./constants";
type Options = Static<typeof optionsSchema>;
export type Tenant = { id: string };
export const run: MiddlewareFn<Options, { tenant: Tenant }> = async (
  { headers, options }, context,
) => {
  const id = typeof headers["x-tenant-id"] === "string"
    ? headers["x-tenant-id"] : options.fallbackTenant;
  return { ...context, tenant: { id } };
};
