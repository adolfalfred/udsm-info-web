import { asc, desc, ilike, and, eq, inArray, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { departments, programmes } from "@/drizzle/schema";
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
    const department = searchParams.get("department");
    const college = searchParams.get("college");

    let orderBy;
    if (order === "asc") {
      if (sort && programmes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(programmes[sort])];
      } else orderBy = [asc(programmes.updatedAt)];
    } else {
      if (sort && programmes.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(programmes[sort])];
      } else orderBy = [desc(programmes.updatedAt)];
    }

    const departmentIds = college
      ? (
          await db.query.departments.findMany({
            where: eq(departments.collegeId, college),
            columns: {
              id: true,
            },
          })
        ).map((dept) => dept.id)
      : [];
    if (department) departmentIds.push(department);

    const where = and(
      or(ilike(programmes.name, `%${s}%`), ilike(programmes.code, `%${s}%`)),
      departmentIds.length > 0
        ? inArray(programmes.departmentId, departmentIds)
        : undefined
    );

    const data = await db.query.programmes.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        department: {
          columns: {
            updatedAt: false,
            createdAt: false,
            id: false,
          },
          with: {
            college: {
              columns: {
                updatedAt: false,
                createdAt: false,
                id: false,
              },
            },
          },
        },
      },
    });
    const total = (
      await db.query.programmes.findMany({ where, columns: { id: true } })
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
      return new Response(err?.message || "Data querying failed!", {
        status: 400,
      });
    }
    return new Response("Failed to query data!", { status: 500 });
  }
}
