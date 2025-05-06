import { NeonDbError } from "@neondatabase/serverless";
import { programmes } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";

export default async function postRequest(request: Request) {
  try {
    const e = await request.json();
    const missingFields = [];
    if (!e.name) missingFields.push("Name");
    if (!e.code) missingFields.push("Code");
    if (!e.years) missingFields.push("Study Years");
    if (!e.departmentId) missingFields.push("Department");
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
      .insert(programmes)
      .values({
        code: e.code,
        name: e.name,
        years: e.years,
        departmentId: e.departmentId,
      })
      .returning({ id: programmes.id });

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
    return new Response("Failed to add Ward!", { status: 500 });
  }
}
