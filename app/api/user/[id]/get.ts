import { NeonDbError } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { db } from "@/drizzle/db";

export default async function getRequest(id: string) {
  try {
    const data = await db.query.users.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      with: {
        posts: {
          limit: 10,
          columns: {
            userId: false,
          },
        },
        events: {
          limit: 10,
          columns: {
            userId: false,
          },
          with: {
            event: true,
          },
        },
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
          limit: 10,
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
          limit: 10,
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
          limit: 10,
          columns: {
            userId: false,
          },
          with: {
            role: true,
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
