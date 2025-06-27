import { NeonDbError } from "@neondatabase/serverless";
import { comments, posts } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { db } from "@/drizzle/db";

export default async function deleteRequest(id: string) {
  try {
    const res = await db.query.comments.findFirst({
      where: (table, { eq }) => eq(table.id, id),
    });
    if (res) {
      // await db.transaction(async (db) => {
      await db
        .update(posts)
        .set({
          comments: sql`${posts.comments} - 1`,
          updatedAt: posts.updatedAt,
        })
        .where(eq(posts.id, res.postId));
      await db.delete(comments).where(eq(comments.id, id));
      // });
      revalidatePath(`/`, "layout");
    }
    return new Response(`${id}`);
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data deletion failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data deletion failed!", {
        status: 400,
      });
    }
    return new Response("Failed to delete data!", { status: 500 });
  }
}
