import { db } from "@/drizzle/db";
import { NeonDbError } from "@neondatabase/serverless";

export default async function getRequest(id: number) {
  try {
    const data = await db.query.ward.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      with: {
        district: {
          columns: {
            createdAt: false,
            updatedAt: false,
            id: false,
          },
          with: {
            region: {
              columns: {
                createdAt: false,
                updatedAt: false,
                id: false,
              },
            },
          },
        },
        streets: {
          columns: {
            createdAt: false,
            updatedAt: false,
            wardId: false,
          },
        },
      },
    });
    if (!data) return new Response(null, { status: 404 });
    return Response.json(data);
  } catch (err) {
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data querying failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    return new Response("Fetch failed!", { status: 500 });
  }
}
