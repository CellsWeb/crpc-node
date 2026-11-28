import { timingSafeEqual } from "node:crypto";
import { AppError, ErrorCode, type MiddlewareFn } from "@cellsweb/rpc-core";
// APP_API_TOKEN is defined by this application recipe, not by CoreRpcOptions.
export const run: MiddlewareFn<{ role: string }> = async ({ headers, options }, context) => {
  const expected = process.env.APP_API_TOKEN;
  if (!expected) throw new Error("APP_API_TOKEN must be configured by the application");
  const provided = typeof headers.authorization === "string"
    ? headers.authorization.replace(/^Bearer /, "") : "";
  const a = Buffer.from(provided), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b))
    throw new AppError(ErrorCode.UNAUTHORIZED, "Invalid API key");
  return { ...context, actor: { id: "service", role: options.role } };
};
