import { NeonDbError } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { comments } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.json();
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (e.postId) data.postId = e.postId;
    if (e.userId) data.userId = e.userId;
    if (e.content) data.content = e.content;

    const res = await db
      .update(comments)
      .set(data)
      .where(eq(comments.id, id))
      .returning({ id: comments.id });

    revalidatePath("/", "layout");
    return new Response(`${res[0].id}`, { status: 200 });
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data update failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data update failed!", {
        status: 400,
      });
    }
    return new Response("Failed to update user!", { status: 500 });
  }
}
