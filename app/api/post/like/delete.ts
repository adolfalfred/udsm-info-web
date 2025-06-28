import { NeonDbError } from "@neondatabase/serverless";
import { postLikes, posts } from "@/drizzle/schema";
import type { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/drizzle/db";

export default async function deleteRequest(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("user");
    const postId = searchParams.get("post");

    if (!userId || !postId)
      return new Response("User Id and Post Id are required!", { status: 400 });

    // const res = await db.transaction(async (db) => {
    const res = await db
      .update(posts)
      .set({ likes: sql`${posts.likes} - 1`, updatedAt: posts.updatedAt })
      .where(eq(posts.id, postId))
      .returning({ id: posts.id });

    await db
      .delete(postLikes)
      .where(and(eq(postLikes.userId, userId), eq(postLikes.postId, postId)));
    //   return res;
    // });

    revalidatePath(`/`, "layout");
    return new Response(`${res[0].id}`);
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
