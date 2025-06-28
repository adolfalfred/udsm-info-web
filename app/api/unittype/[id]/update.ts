import { NeonDbError } from "@neondatabase/serverless";
import { unitTypes } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: number) {
  try {
    const e = await request.json();
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (e.name) data.name = e.name;
    if (e.description) data.description = e.description;

    const res = await db
      .update(unitTypes)
      .set(data)
      .where(eq(unitTypes.id, id))
      .returning({ id: unitTypes.id });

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
