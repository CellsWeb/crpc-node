import { AppError, ErrorCode, type MiddlewareFn } from "@cellsweb/rpc-core";
export const run: MiddlewareFn<{}, { requestMeta: { label: string } }> = async (
  _params, context,
) => {
  const tenant = context.tenant;
  if (!tenant || typeof tenant !== "object" || !("id" in tenant) || typeof tenant.id !== "string")
    throw new AppError(ErrorCode.INVALID_BODY, "tenantResolver must run before requestMeta");
  return { ...context, requestMeta: { label: `tenant:${tenant.id}` } };
};
