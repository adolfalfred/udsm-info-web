import { NeonDbError } from "@neondatabase/serverless";
import { feedbackTypes } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function deleteRequest(id: string) {
  try {
    await db.delete(feedbackTypes).where(eq(feedbackTypes.name, id));
    revalidatePath(`/`, "layout");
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
