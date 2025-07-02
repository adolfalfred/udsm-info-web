import { NextResponse } from "next/server";
import { users } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { signIn } from "@/auth";

export default async function postRequest(request: Request) {
  try {
    const { regNo, password, notificationId } = await request.json();
    const missingFields = [];
    if (!regNo || typeof regNo !== "string")
      missingFields.push("Registration Number");
    if (!password || typeof regNo !== "string") missingFields.push("Password");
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
    if (notificationId && typeof notificationId === "string") {
      const present = await db.query.users.findFirst({
        where: eq(users.regNo, regNo),
        columns: { notificationIds: true },
      });
      if (!present) return new Response("Invalid credentials", { status: 401 });
      const notificationIds = [
        ...new Set([...present.notificationIds, notificationId]),
      ];
      await db
        .update(users)
        .set({ notificationIds })
        .where(eq(users.regNo, regNo));
    }

    const user = await signIn("credentials", {
      regNo,
      password,
      redirect: false,
    });

    if (user?.error)
      return NextResponse.json({ error: user.error }, { status: 401 });
    return NextResponse.json({ message: "Login successful" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
