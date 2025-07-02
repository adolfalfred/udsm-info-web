import { NeonDbError } from "@neondatabase/serverless";
import { chatMembers } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";

export default async function postRequest(request: Request) {
  try {
    const e = await request.json();
    const missingFields = [];
    if (
      !Array.isArray(e.members) ||
      e.members.length === 0 ||
      !e.members.every((id: string) => typeof id === "string")
    )
      missingFields.push("Member Id array");
    if (!e.chatId) missingFields.push("Chat Id");
    missingFields.push("Type");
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

    const data: (typeof chatMembers.$inferInsert)[] = e.members.map(
      (userId: string) => ({ chatId: e.chatId, userId })
    );

    const res = await db
      .insert(chatMembers)
      .values(data)
      .returning({ id: chatMembers.chatId });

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
