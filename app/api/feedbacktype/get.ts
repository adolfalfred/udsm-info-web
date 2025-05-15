import { NeonDbError } from "@neondatabase/serverless";
import { asc, desc, ilike } from "drizzle-orm";
import { feedbackTypes } from "@/drizzle/schema";
import { NextRequest } from "next/server";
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

    let orderBy;
    if (order === "asc") {
      if (sort && feedbackTypes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(feedbackTypes[sort])];
      } else orderBy = [asc(feedbackTypes.name)];
    } else {
      if (sort && feedbackTypes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(feedbackTypes[sort])];
      } else orderBy = [desc(feedbackTypes.name)];
    }

    const where = ilike(feedbackTypes.name, `%${s}%`);

    const data = await db.query.feedbackTypes.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        feedbacks: {
          columns: {
            typeId: false,
            createdAt: false,
            updatedAt: false,
          },
        },
      },
    });
    const total = (
      await db.query.feedbackTypes.findMany({ where, columns: { name: true } })
    ).length;
    const pages = Math.ceil(total / limit);
    const prevPage = page > 1;
    const nextPage = page < pages;
    return Response.json({ total, pages, page, nextPage, prevPage, data });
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
