import { NeonDbError } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { db } from "@/drizzle/db";
import { messages } from "@/drizzle/schema";
import { desc } from "drizzle-orm";

export default async function getRequest(id: string) {
  try {
    const data = await db.query.chats.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      with: {
        members: {
          limit: 2,
          columns: {
            chatId: false,
            userId: false,
          },
          with: {
            user: {
              columns: {
                id: true,
                name: true,
                email: true,
                phone: true,
                image: true,
                regNo: true,
                notificationIds: true,
              },
            },
          },
        },
        messages: {
          limit: 2,
          orderBy: desc(messages.createdAt),
          columns: {
            chatId: false,
          },
        },
      },
    });
    if (!data) return new NextResponse(null, { status: 204 });
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data querying failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data querying failed!", {
        status: 400,
      });
    }
    return new Response("Fetch failed!", { status: 500 });
  }
}
