import type { DefaultSession } from "next-auth";
import { roles } from "./drizzle/schema";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string | null;
      regNo?: string | null;
      phone?: string | null;
      roles?: (typeof roles.$inferSelect)[];
    } & DefaultSession["user"];
  }
}
