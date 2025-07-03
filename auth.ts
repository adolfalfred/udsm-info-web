import type { AdapterAccountType } from "next-auth/adapters";
import { accounts, roles, users } from "./drizzle/schema";
import Credentials from "next-auth/providers/credentials";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import Google from "next-auth/providers/google";
import { compareData } from "./lib/utils";
import { eq, or } from "drizzle-orm";
import { db } from "./drizzle/db";
import NextAuth from "next-auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    Credentials({
      credentials: {
        regNo: {
          type: "text",
          label: "Registration Number",
          placeholder: "2022-00-0000",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
        },
      },
      authorize: async (credentials) => {
        if (!credentials?.regNo || !credentials?.password) return null;
        // Admin credentials check
        if (
          credentials.regNo === "admin" &&
          credentials.password === "admin123"
        ) {
          return {
            id: "admin",
            regNo: "admin",
            name: "Administrator",
            email: "admin@udsm.info",
            roles: [ { name: "admin" } ], // mimic roles structure
            isAdmin: true,
          };
        }
        const res = await db.query.users.findFirst({
          where: or(
            eq(users.regNo, credentials.regNo as string),
            eq(users.email, credentials.regNo as string)
          ),
          columns: {
            id: true,
            email: true,
            name: true,
            image: true,
            password: true,
            phone: true,
            regNo: true,
          },
        });
        if (res) {
          if (!res?.password) return null;
          if (compareData(credentials.password as string, res.password)) {
            const { password, ...safeUser } = res;
            return safeUser;
          }
        }
        return null;
      },
    }),
    Google,
  ],
  trustHost: true,
  session: { strategy: "jwt" },
  callbacks: {
    async signIn({ account, user, email }) {
      if (!user || !user?.email || account === null) return false;
      if (email && email.verificationRequest === false) return false;
      if (
        account?.provider === "google" &&
        account?.type &&
        account?.access_token &&
        account?.expires_at &&
        account?.id_token &&
        account?.scope &&
        account?.token_type
      ) {
        const present = await db.query.users.findFirst({
          where: eq(users.email, user.email as string),
          columns: { id: true, image: true },
        });
        if (present && present.id) {
          const ac = await db.query.accounts.findFirst({
            where: eq(accounts.userId, present.id),
            columns: { userId: true },
          });
          if (!ac) {
            await db.insert(accounts).values({
              ...account,
              type: account.type as AdapterAccountType,
              userId: present.id,
              refresh_token: account?.refresh_token || null,
              session_state: null,
            });
            if (!present.image && user?.image)
              await db
                .update(users)
                .set({ image: user?.image })
                .where(eq(users.id, present.id));
          }
        }
      }
      return true;
    },
    async jwt({ trigger, session, user, token, account }) {
      if (user) {
        //@ts-expect-error no defined type
        if (!user?.roles || !user?.id || !user?.regNo || !user?.phone) {
          const present = await db.query.users.findFirst({
            where: eq(users.email, user?.email as string),
            columns: {
              id: true,
              regNo: true,
              phone: true,
            },
            with: {
              userRoles: {
                columns: {
                  roleId: false,
                  userId: false,
                },
                with: {
                  role: {
                    columns: {
                      createdAt: false,
                      updatedAt: false,
                    },
                  },
                },
              },
            },
          });
          if (present) {
            if (present?.id) token.id = present.id;
            if (present?.regNo) token.regNo = present.regNo;
            if (present?.phone) token.phone = present.phone;
            if (present?.userRoles) {
              const userRoles: Omit<
                typeof roles.$inferSelect,
                "createdAt" | "updatedAt"
              >[] = [];
              present.userRoles.forEach(({ role }) => {
                userRoles.push(role);
              });
              token.roles = userRoles;
            }
            if ('isAdmin' in user && user.isAdmin) token.isAdmin = true;
          }
        } else {
          token.id = user?.id;
          //@ts-expect-error no defined type
          token.regNo = user?.regNo;
          //@ts-expect-error no defined type
          token.phone = user?.phone;
          //@ts-expect-error no defined type
          token.roles = user?.roles;
          if ('isAdmin' in user && user.isAdmin) token.isAdmin = true;
        }
      }
      if (trigger === "update") {
        token.id = session.user?.id;
        token.regNo = session.user?.regNo;
        token.email = session.user?.email;
        token.phone = session.user?.phone;
        token.name = session.user?.name;
        token.picture = session.user?.image;
        token.roles = session.user?.roles;
      }
      if (account) token.accessToken = account.access_token;
      return token;
    },
    async session({ session, token }) {
      Object.assign(session, {
        user: {
          id: token?.id || null,
          regNo: token?.regNo || null,
          email: token?.email || null,
          phone: token?.phone || null,
          name: token?.name || null,
          image: token?.picture || null,
          roles: token?.roles || null,
          isAdmin: token?.isAdmin || false,
        },
        accessToken: token.accessToken,
      });
      return session;
    },
  },
});
