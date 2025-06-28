import { comments, postLikes, postProgrammes, posts } from "@/drizzle/schema";
import { asc, desc, ilike, and, or, eq, inArray } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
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
    const available = searchParams.get("available");
    const resolvedAvailable =
      available === "false" ? false : available === "all" ? undefined : true;
    const type = searchParams.get("type");
    const user = searchParams.get("user");
    const userId = searchParams.get("userId");
    const programme = searchParams.get("programme");
    const year = searchParams.get("year");
    const programmeYear = !isNaN(Number(year)) ? Number(year) : undefined;

    let orderBy;
    if (order === "asc") {
      if (sort && posts.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [asc(posts[sort])];
      } else orderBy = [asc(posts.updatedAt)];
    } else {
      if (sort && posts.hasOwnProperty(sort)) {
        //@ts-expect-error ts doesnt understand this
        orderBy = [desc(posts[sort])];
      } else orderBy = [desc(posts.updatedAt)];
    }

    let ids: string[] = [];
    if (programme && programmeYear) {
      ids = await db.query.postProgrammes
        .findMany({
          where: and(
            eq(postProgrammes.programmeId, programme),
            eq(postProgrammes.programmeYear, programmeYear)
          ),
          columns: { postId: true },
        })
        .then((res) => res.map((item) => item.postId));
    }

    const where = and(
      or(ilike(posts.title, `%${s}%`), ilike(posts.content, `%${s}%`)),
      resolvedAvailable
        ? eq(posts.availability, true)
        : resolvedAvailable === false
        ? eq(posts.availability, false)
        : or(eq(posts.availability, false), eq(posts.availability, true)),
      type
        ? eq(posts.type, type as (typeof posts.$inferSelect)["type"])
        : undefined,
      user ? eq(posts.userId, user) : undefined,
      ids.length > 0 ? inArray(posts.id, ids) : undefined
    );

    const data = await db.query.posts.findMany({
      limit,
      offset: limit * (page - 1),
      orderBy,
      where,
      with: {
        postComments: userId
          ? {
              where: eq(comments.userId, userId),
              orderBy: [desc(comments.updatedAt)],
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
            }
          : undefined,
        postLikes: userId
          ? {
              where: eq(postLikes.userId, userId),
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
            }
          : {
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
            },
        postCategories: {
          columns: {
            postId: false,
          },
          with: {
            category: {
              columns: {
                id: false,
                createdAt: false,
                updatedAt: false,
              },
            },
          },
        },
        postColleges: {
          columns: {
            postId: false,
          },
          with: {
            college: {
              columns: {
                createdAt: false,
                id: false,
                updatedAt: false,
              },
            },
          },
        },
        postDepartments: {
          columns: {
            postId: false,
          },
          with: {
            department: {
              columns: {
                createdAt: false,
                id: false,
                updatedAt: false,
              },
              with: {
                college: {
                  columns: {
                    id: false,
                    createdAt: false,
                    updatedAt: false,
                  },
                },
              },
            },
          },
        },
        postProgrammes: {
          columns: {
            postId: false,
          },
          with: {
            programme: {
              columns: {
                createdAt: false,
                departmentId: false,
                id: false,
                updatedAt: false,
              },
            },
          },
        },
        postUnits: {
          columns: {
            postId: false,
          },
          with: {
            unit: {
              columns: {
                createdAt: false,
                id: false,
                updatedAt: false,
              },
              with: {
                unitType: {
                  columns: {
                    createdAt: false,
                    id: false,
                    updatedAt: false,
                  },
                },
              },
            },
          },
        },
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
      await db.query.posts.findMany({ where, columns: { id: true } })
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
