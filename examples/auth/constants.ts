import { Type } from "@sinclair/typebox";
export const metadata = { name: "apiKey", description: "Verify the application API key" };
export const headersSchema = Type.Object({ authorization: Type.String() });
export const optionsSchema = Type.Object({ role: Type.String({ default: "writer" }) });
