import { chatMembers, chats, messages, users } from "@/drizzle/schema";
import { and, asc, desc, eq, ne, ilike, inArray, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { NeonDbError } from "@neondatabase/serverless";
import { db } from "@/drizzle/db";

type Props = typeof chats.$inferSelect;

export default async function getRequest(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const resolvedPage = parseInt(searchParams.get("page") || "1", 10);
    const page = resolvedPage > 0 ? resolvedPage : 1;
    const resolvedLimit = parseInt(searchParams.get("limit") || "20", 10);
    const limit = resolvedLimit > 0 ? resolvedLimit : 20;
    const s = searchParams.get("s") || "";
    const sort = searchParams.get("sort");
    const order = searchParams.get("order");
    const type = searchParams.get("type");
    const user = searchParams.get("user");

    let orderBy;
    if (order === "asc") {
      if (sort && chats.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(chats[sort])];
      } else orderBy = [asc(chats.updatedAt)];
    } else {
      if (sort && chats.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(chats[sort])];
      } else orderBy = [desc(chats.updatedAt)];
    }

    let userIdz: string[] = [];
    if (user) {
      userIdz = await db.query.chatMembers
        .findMany({
          where: eq(chatMembers.userId, user),
          columns: { chatId: true },
        })
        .then((res) => res.map((item) => item.chatId));
    }

    let ids: string[] = [];
    if (s.length > 0) {
      const userIds = await db.query.users
        .findMany({
          where: and(
            or(
              ilike(users.name, `%${s}%`),
              ilike(users.email, `%${s}%`),
              ilike(users.regNo, `%${s}%`)
            ),
            user ? ne(users.id, user) : undefined
          ),
          columns: { id: true },
        })
        .then((res) => res.map((item) => item.id));

      if (userIds.length > 0) {
        ids = await db.query.chatMembers
          .findMany({
            where: inArray(chatMembers.userId, userIds),
            columns: { chatId: true },
          })
          .then((res) => res.map((item) => item.chatId));
      }
    }

    const where = and(
      type
        ? type === "chat" || type === "group"
          ? eq(chats.type, type as Props["type"])
          : or(eq(chats.type, "chat"), eq(chats.type, "group"))
        : or(eq(chats.type, "chat"), eq(chats.type, "group")),
      or(
        ilike(chats.name, `%${s}%`),
        ilike(chats.description, `%${s}%`),
        userIdz.length > 0 && ids.length > 0
          ? and(
              userIdz.length > 0 ? inArray(chats.id, userIdz) : undefined,
              ids.length > 0 ? inArray(chats.id, ids) : undefined
            )
          : undefined
      )
    );

    const data = await db.query.chats.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        members: {
          limit: 2,
          columns: {
            chatId: false,
            userId: false,
          },
          with: {
            user: {
              columns: {
                id: true,
                name: true,
                email: true,
                phone: true,
                image: true,
                regNo: true,
                notificationIds: true,
              },
            },
          },
        },
        messages: {
          limit: 2,
          orderBy: desc(messages.createdAt),
          columns: {
            chatId: false,
          },
        },
      },
    });
    const total = (
      await db.query.chats.findMany({ where, columns: { id: true } })
    ).length;
    const pages = Math.ceil(total / limit);
    const prevPage = page > 1;
    const nextPage = page < pages;
    return NextResponse.json(
      { total, pages, page, nextPage, prevPage, data },
      { status: 200 }
    );
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data querying failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data query failed!", {
        status: 400,
      });
    }
    return new Response("Fetch failed!", { status: 500 });
  }
}
