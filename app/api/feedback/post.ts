import { NeonDbError } from "@neondatabase/serverless";
import { feedbacks } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";

export default async function postRequest(request: Request) {
  try {
    const e = await request.json();
    const missingFields = [];
    if (!e.title) missingFields.push("Title");
    if (!e.description) missingFields.push("Description");
    if (!e.userId) missingFields.push("User");
    if (!e.typeId) missingFields.push("Type");
    if (missingFields.length > 0) {
      const formattedFields =
        missingFields.length > 1
          ? missingFields.slice(0, -1).join(", ") +
            " and " +
            missingFields.slice(-1)
          : missingFields[0];
      return new Response(
        `${formattedFields} ${
          missingFields.length === 1 ? "is" : "are"
        } required!`,
        {
          status: 400,
        }
      );
    }

    const res = await db
      .insert(feedbacks)
      .values({
        title: e.title,
        description: e.description,
        typeId: e.typeId,
        userId: e.userId,
      })
      .returning({ id: feedbacks.id });

    revalidatePath("/", "layout");
    return new Response(`${res[0].id}`, { status: 201 });
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data insertion failed!",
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
    return new Response("Failed to add data!", { status: 500 });
  }
}
