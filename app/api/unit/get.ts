import { type NextRequest, NextResponse } from "next/server";
import { NeonDbError } from "@neondatabase/serverless";
import { and, asc, desc, eq, ilike, or } from "drizzle-orm";
import { units } from "@/drizzle/schema";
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
    const type = searchParams.get("type");

    let orderBy;
    if (order === "asc") {
      if (sort && units.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(units[sort])];
      } else orderBy = [asc(units.updatedAt)];
    } else {
      if (sort && units.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(units[sort])];
      } else orderBy = [desc(units.updatedAt)];
    }

    const where = and(
      or(ilike(units.name, `%${s}%`), ilike(units.description, `%${s}%`)),
      type && !isNaN(Number(type))
        ? eq(units.unitTypeId, Number(type))
        : undefined
    );

    const data = await db.query.units.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        unitType: {
          columns: {
            updatedAt: false,
            createdAt: false,
            id: false,
          },
        },
      },
    });
    const total = (
      await db.query.units.findMany({ where, columns: { id: true } })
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
