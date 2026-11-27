import { Type } from "@sinclair/typebox";
import { Files, FormNum, FormBool } from "@cellsweb/rpc-core";
export const contentType = "multipart/form-data";
export const inputSchema = Type.Object({
  files: Files({ maxCount: 3, maxSizeBytes: 1_000_000, mimeTypes: ["text/plain"] }),
  count: FormNum({ minimum: 1 }), published: FormBool(),
});
export const outputSchema = Type.Object({ names: Type.Array(Type.String()), count: Type.Number(), published: Type.Boolean() });
