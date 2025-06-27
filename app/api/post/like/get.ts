import { and, asc, desc, eq, ilike, inArray, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { NeonDbError } from "@neondatabase/serverless";
import { postLikes, users } from "@/drizzle/schema";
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
    const post = searchParams.get("post");
    const user = searchParams.get("user");

    let orderBy;
    if (order === "asc") {
      if (sort && postLikes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(postLikes[sort])];
      } else orderBy = [asc(postLikes.updatedAt)];
    } else {
      if (sort && postLikes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(postLikes[sort])];
      } else orderBy = [desc(postLikes.updatedAt)];
    }

    const usersId = await db.query.users.findMany({
      where: or(
        ilike(users.name, `%${s}%`),
        ilike(users.regNo, `%${s}%`),
        ilike(users.email, `%${s}%`)
      ),
      columns: { id: true },
    });
    const userIds = usersId.map((u) => u.id);

    const where = and(
      post ? eq(postLikes.postId, post) : undefined,
      user ? eq(postLikes.userId, user) : undefined,
      userIds.length > 0 ? inArray(postLikes.userId, userIds) : undefined
    );

    const data = await db.query.postLikes.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      columns: {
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
          },
        },
      },
    });
    const total = (
      await db.query.postLikes.findMany({ where, columns: { createdAt: true } })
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
