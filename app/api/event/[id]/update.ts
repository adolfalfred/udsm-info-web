import { NeonDbError } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { events } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.formData();
    const title = e.get("title") as string;
    const content = e.get("content") as string;
    const location = e.get("location") as string;
    const date = e.get("date") as string;
    const startTime = e.get("startTime") as string;
    const endTime = e.get("endTime") as string;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (title) data.title = title;
    if (content) data.content = content;
    if (location) data.location = location;
    if (date) data.date = new Date(date);
    if (startTime) data.startTime = startTime;
    if (endTime) data.endTime = endTime;

    // const present = await db.query.events.findFirst({
    //   where: eq(events.id, id),
    //   columns: {
    //     media: true,
    //     organizers: true,
    //   },
    // });

    const res = await db
      .update(events)
      .set(data)
      .where(eq(events.id, id))
      .returning({ id: events.id });

    revalidatePath("/", "layout");
    return Response.json(res[0]);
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
