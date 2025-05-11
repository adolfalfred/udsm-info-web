import { db } from "@/drizzle/db";
import { users } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { eq, or } from "drizzle-orm";

export default async function POST(request: Request) {
  try {
    const e = await request.json();
    const missingFields = [];
    if (!e?.email) missingFields.push("Email");
    if (!e?.regNo) missingFields.push("Registration Number");
    if (!e?.phone) missingFields.push("Phone Number");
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

    const res = await fetch(
      `https://aris3.udsm.ac.tz/uploaded_files/student/photos/${e.regNo.trim()}.jpg`
    );

    const contentType = res.headers.get("content-type");
    if (!contentType)
      return new Response(
        `Failed to verify Registration Number, UDSM server error!`,
        {
          status: 500,
        }
      );
    if (!contentType.startsWith("image/"))
      return new Response(`Unregistered Registration Number!`, { status: 401 });
    if (!res.ok)
      return new Response(
        `Failed to verify Registration Number, UDSM server error!`,
        {
          status: 500,
        }
      );

    const present = await db.query.users.findFirst({
      where: or(
        eq(users.email, e.email.trim()),
        eq(users.regNo, e.regNo.trim()),
        eq(users.phone, e.phone.trim())
      ),
    });
    if (present)
      return new Response(
        `Account with the same Email / Registration Number / Phone Number already exists!`,
        { status: 401 }
      );

    return Response.json(
      {
        email: e.email.trim(),
        regNo: e.regNo.trim(),
        phone: e.phone.trim(),
        image: `https://aris3.udsm.ac.tz/uploaded_files/student/photos/${e.regNo.trim()}.jpg`,
      },
      { status: 200 }
    );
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
    return new Response("Internal Servr Error!", { status: 500 });
  }
}
