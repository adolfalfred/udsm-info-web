import { asc, desc, ilike, and, inArray, eq, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { eventCategories, events } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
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
    const category = searchParams.get("category");
    const user = searchParams.get("user");
    const categoryId = isNaN(Number(category)) ? undefined : Number(category);

    let orderBy;
    if (order === "asc") {
      if (sort && events.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(events[sort])];
      } else orderBy = [asc(events.updatedAt)];
    } else {
      if (sort && events.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(events[sort])];
      } else orderBy = [desc(events.updatedAt)];
    }

    const eventIds = categoryId
      ? (
          await db.query.eventCategories.findMany({
            where: eq(eventCategories.categoryId, categoryId),
            columns: {
              eventId: true,
            },
          })
        ).map((dept) => dept.eventId)
      : [];

    const where = and(
      or(ilike(events.title, `%${s}%`), ilike(events.content, `%${s}%`)),
      categoryId ? inArray(events.id, eventIds) : undefined,
      user ? eq(events.userId, user) : undefined
    );

    const data = await db.query.events.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        categories: {
          columns: {
            eventId: false,
          },
          with: {
            category: {
              columns: {
                createdAt: false,
                id: false,
                updatedAt: false,
              },
            },
          },
        },
      },
    });
    const total = (
      await db.query.events.findMany({ where, columns: { id: true } })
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
