import { type NextRequest, NextResponse } from "next/server";
import { comments, postLikes } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { desc, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";

export default async function getRequest(request: NextRequest, id: string) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");
    const data = await db.query.posts.findFirst({
      where: (table, { eq }) => eq(table.id, id),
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
    if (!data) return new NextResponse(null, { status: 204 });
    return NextResponse.json(data, { status: 200 });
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
    return new Response("Fetch failed!", { status: 500 });
  }
}
