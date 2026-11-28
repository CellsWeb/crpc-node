import type { Static } from "@sinclair/typebox";
import type { MiddlewareContext } from "@cellsweb/rpc-core";
import type { inputSchema } from "./constants.js";
export async function run(input: Static<typeof inputSchema>, _context: MiddlewareContext) {
  return { greeting: `Hello, ${input.name}!` };
}
