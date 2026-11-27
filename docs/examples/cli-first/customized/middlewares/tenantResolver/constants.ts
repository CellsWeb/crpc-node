import { Type } from "@sinclair/typebox";
export const metadata = { name: "tenantResolver", description: "Resolve application tenant metadata" };
export const optionsSchema = Type.Object({ fallbackTenant: Type.String({ default: "demo" }) });
export const headersSchema = Type.Object({ "x-tenant-id": Type.Optional(Type.String()) });
