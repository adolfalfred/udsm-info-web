import { and, asc, desc, eq, ilike, inArray, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { NeonDbError } from "@neondatabase/serverless";
import { chatMembers, users } from "@/drizzle/schema";
import { db } from "@/drizzle/db";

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
    const chat = searchParams.get("chat");
    const ad = searchParams.get("admin");
    const admin = ad ? (ad === "true" ? true : false) : undefined;

    let orderBy;
    if (order === "asc") {
      if (sort && chatMembers.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(chatMembers[sort])];
      } else orderBy = [asc(chatMembers.updatedAt)];
    } else {
      if (sort && chatMembers.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(chatMembers[sort])];
      } else orderBy = [desc(chatMembers.updatedAt)];
    }

    let ids: string[] = [];
    if (s) {
      ids = await db.query.users
        .findMany({
          where: or(
            ilike(users.name, `%${s}%`),
            ilike(users.email, `%${s}%`),
            ilike(users.regNo, `%${s}%`)
          ),
          columns: { id: true },
        })
        .then((res) => res.map((item) => item.id));
    }

    const where = and(
      chat ? eq(chatMembers.chatId, chat) : undefined,
      admin !== undefined ? eq(chatMembers.isAdmin, admin) : undefined,
      ids.length > 0 ? inArray(chatMembers.userId, ids) : undefined
    );

    const data = await db.query.chatMembers.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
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
        chat: true,
      },
    });
    const total = (
      await db.query.chatMembers.findMany({ where, columns: { chatId: true } })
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
