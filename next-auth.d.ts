import type { DefaultSession } from "next-auth";
import { roles } from "./drizzle/schema";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string | null;
      regNo?: string | null;
      phone?: string | null;
      roles?: Omit<typeof roles.$inferSelect, "createdAt" | "updatedAt">[];
    } & DefaultSession["user"];
  }
}
