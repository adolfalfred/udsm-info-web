import { NeonDbError } from "@neondatabase/serverless";
import { db } from "@/drizzle/db";

export default async function getRequest(id: string) {
  try {
    const data = await db.query.comments.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      columns: {
        userId: false,
        commentId: false,
      },
      with: {
        comments: {
          limit: 20,
          columns: {
            userId: false,
            commentId: false,
          },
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
      return new Response(err?.message || "Data querying failed!", {
        status: 400,
      });
    }
    return new Response("Fetch failed!", { status: 500 });
  }
}
