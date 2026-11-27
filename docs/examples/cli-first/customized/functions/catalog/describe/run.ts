import type { Static } from "@sinclair/typebox";
import { AppError, ErrorCode, type InferContext } from "@cellsweb/rpc-core";
import type { inputSchema, outputSchema } from "./constants";
import type { middlewares } from "./middlewares";
type Input = Static<typeof inputSchema>;
type Output = Static<typeof outputSchema>;
export const run = async (input: Input, context: InferContext<typeof middlewares>): Promise<Output> => {
  // InferContext does not infer attached output shapes in v2. Narrow application values.
  const meta = context.requestMeta;
  if (!meta || typeof meta !== "object" || !("label" in meta) || typeof meta.label !== "string")
    throw new AppError(ErrorCode.INVALID_BODY, "requestMeta output is missing");
  // Business logic belongs here; the CLI already generated the surrounding contract.
  return { result: `${meta.label} -> ${input.example}` };
};
