import { Type } from "@sinclair/typebox";
export const metadata = { description: "Greet a person", tags: ["start"] };
export const contentType = "application/json";
export const inputSchema = Type.Object({ name: Type.String({ minLength: 1 }) });
export const outputSchema = Type.Object({ greeting: Type.String() });
