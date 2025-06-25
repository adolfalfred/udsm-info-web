import { type NextRequest, NextResponse } from "next/server";
import { and, asc, desc, eq, ilike, or } from "drizzle-orm";
import { NeonDbError } from "@neondatabase/serverless";
import { feedbacks } from "@/drizzle/schema";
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
    const user = searchParams.get("user");
    const type = searchParams.get("type");
    const status = searchParams.get("status");

    let orderBy;
    if (order === "asc") {
      if (sort && feedbacks.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(feedbacks[sort])];
      } else orderBy = [asc(feedbacks.updatedAt)];
    } else {
      if (sort && feedbacks.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(feedbacks[sort])];
      } else orderBy = [desc(feedbacks.updatedAt)];
    }

    const where = and(
      or(
        ilike(feedbacks.title, `%${s}%`),
        ilike(feedbacks.description, `%${s}%`)
      ),
      type ? eq(feedbacks.typeId, type) : undefined,
      user ? eq(feedbacks.userId, user) : undefined,
      status
        ? eq(
            feedbacks.status,
            status as (typeof feedbacks.$inferSelect)["status"]
          )
        : undefined
    );

    const data = await db.query.feedbacks.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        user: {
          columns: {
            createdAt: false,
            emailVerified: false,
            password: false,
            updatedAt: false,
          },
        },
      },
    });
    const total = (
      await db.query.feedbacks.findMany({ where, columns: { id: true } })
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
