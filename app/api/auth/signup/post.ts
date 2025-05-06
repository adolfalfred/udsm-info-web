import { NeonDbError } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { users } from "@/drizzle/schema";
import { hashData } from "@/lib/utils";
import { db } from "@/drizzle/db";

type Props = typeof users.$inferInsert;

export default async function postRequest(request: Request) {
  try {
    const e = await request.json();
    const missingFields = [];
    if (!e?.name) missingFields.push("Name");
    if (!e?.regNo) missingFields.push("Registration Number");
    if (!e?.regNo) missingFields.push("Registration Number");
    if (!e?.password) missingFields.push("Password");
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

    const password = hashData(e.password);
    const data: Props = {
      name: e.name,
      regNo: e.regNo,
      password: password,
      email: e?.email || null,
      phone: e?.phone || null,
    };
    const res = await db.insert(users).values(data).returning({ id: users.id });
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
        return new Response("User already exists!", {
          status: 400,
        });
      return new Response(err?.message || "Data insertion failed!", {
        status: 400,
      });
    }
    return new Response("Failed to create user!", { status: 500 });
  }
}
