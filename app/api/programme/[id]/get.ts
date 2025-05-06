import { NeonDbError } from "@neondatabase/serverless";
import { db } from "@/drizzle/db";

export default async function getRequest(id: string) {
  try {
    const data = await db.query.departments.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      with: {
        college: {
          columns: {
            updatedAt: false,
            createdAt: false,
            id: false,
          },
        },
        programmes: {
          columns: {
            updatedAt: false,
            createdAt: false,
            departmentId: false,
          },
        },
      },
    });
    if (!data) return new Response(null, { status: 404 });
    return Response.json(data);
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
      return new Response(err?.message || "Data insertion failed!", {
        status: 400,
      });
    }
    return new Response("Fetch failed!", { status: 500 });
  }
}
