import type { Static } from "@sinclair/typebox";
import type { inputSchema } from "./constants.js";
export async function run(input: Static<typeof inputSchema>) {
  // Persist any files here before returning. These paths are request-temporary.
  return { names: input.files.map(file => file.filename), count: input.count, published: input.published };
}
