import { NeonDbError } from "@neondatabase/serverless";
import type { NextRequest } from "next/server";
import { chatMembers } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";

export default async function patchRequest(request: NextRequest) {
  try {
    const e = await request.json();
    const isAdmin = e.isAdmin as string;
    const searchParams = request.nextUrl.searchParams;
    const chatId = searchParams.get("chatId");
    const userId = searchParams.get("userId");

    if (!chatId || !userId || !isAdmin)
      return new Response("isAdmin, Chat Id and User Id are required!", {
        status: 400,
      });

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};

    if (isAdmin === "true") data.isAdmin = true;
    else data.isAdmin = false;

    const res = await db
      .update(chatMembers)
      .set(data)
      .where(
        and(eq(chatMembers.userId, userId), eq(chatMembers.chatId, chatId))
      )
      .returning({ id: chatMembers.chatId });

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
    return new Response("Failed to update data!", { status: 500 });
  }
}
