import { and, asc, desc, eq, ilike, inArray, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { userProgrammes, users } from "@/drizzle/schema";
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
    const programme = searchParams.get("programme");
    const year = searchParams.get("year");

    let orderBy;
    if (order === "asc") {
      if (sort && users.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(users[sort])];
      } else orderBy = [asc(users.updatedAt)];
    } else {
      if (sort && users.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(users[sort])];
      } else orderBy = [desc(users.updatedAt)];
    }

    let ids: string[] = [];
    if (programme || year) {
      const y = !isNaN(Number(year)) ? Number(year) : undefined;
      ids = await db.query.userProgrammes
        .findMany({
          where: and(
            programme ? eq(userProgrammes.programmeId, programme) : undefined,
            y ? eq(userProgrammes.currentStudyYear, y) : undefined
          ),
          columns: { userId: true },
        })
        .then((res) => res.map((item) => item.userId));
    }

    const where = and(
      or(
        ilike(users.name, `%${s}%`),
        ilike(users.email, `%${s}%`),
        ilike(users.regNo, `%${s}%`)
      ),
      ids.length > 0 ? inArray(users.id, ids) : undefined
    );

    const data = await db.query.users.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      columns: {
        password: false,
      },
      with: {
        programme: {
          limit: 10,
          columns: {
            userId: false,
          },
          with: {
            programme: {
              with: {
                department: {
                  with: {
                    college: true,
                  },
                },
              },
            },
          },
        },
        leadingUnits: {
          limit: 1000,
          columns: {
            userId: false,
          },
          with: {
            unit: {
              with: {
                unitType: true,
              },
            },
          },
        },
        subscribedUnits: {
          limit: 1000,
          columns: {
            userId: false,
          },
          with: {
            unit: {
              with: {
                unitType: true,
              },
            },
          },
        },
        userRoles: {
          limit: 1000,
          columns: {
            userId: false,
          },
          with: {
            role: true,
          },
        },
      },
    });
    const total = (
      await db.query.users.findMany({ where, columns: { id: true } })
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
