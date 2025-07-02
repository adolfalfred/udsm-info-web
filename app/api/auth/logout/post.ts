import { NextResponse } from "next/server";
import { users } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { signOut } from "@/auth";
import { eq } from "drizzle-orm";

export default async function postRequest(request: Request) {
  try {
    const { id, notificationId } = await request.json();
    if (notificationId && id && typeof id === "string") {
      const present = await db.query.users.findFirst({
        where: eq(users.id, id),
        columns: { notificationIds: true },
      });
      if (present) {
        const notificationIds = present.notificationIds.filter(
          (item) => item !== notificationId
        );
        await db.update(users).set({ notificationIds });
      }
    }
    await signOut({ redirect: false });
    return NextResponse.json({ message: "Logout successful" }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
