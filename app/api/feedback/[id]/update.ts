import { NeonDbError } from "@neondatabase/serverless";
import { feedbacks } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.json();
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (e.title) data.title = e.title;
    if (e.description) data.description = e.description;
    if (e.typeId) data.typeId = e.typeId;
    if (e.status) data.status = e.status;
    if (e.reviewDate) data.reviewDate = new Date(e.reviewDate);

    const res = await db
      .update(feedbacks)
      .set(data)
      .where(eq(feedbacks.id, id))
      .returning({ id: feedbacks.id });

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
