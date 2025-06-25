import { type NextRequest, NextResponse } from "next/server";
import { NeonDbError } from "@neondatabase/serverless";
import { asc, desc, ilike, or } from "drizzle-orm";
import { unitTypes } from "@/drizzle/schema";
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
      if (sort && unitTypes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(unitTypes[sort])];
      } else orderBy = [asc(unitTypes.updatedAt)];
    } else {
      if (sort && unitTypes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(unitTypes[sort])];
      } else orderBy = [desc(unitTypes.updatedAt)];
    }

    const where = or(
      ilike(unitTypes.name, `%${s}%`),
      ilike(unitTypes.description, `%${s}%`)
    );

    const data = await db.query.unitTypes.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        units: {
          columns: {
            updatedAt: false,
            createdAt: false,
          },
        },
      },
    });
    const total = (
      await db.query.unitTypes.findMany({ where, columns: { id: true } })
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
