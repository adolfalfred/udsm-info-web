import { userProgrammes, userRoles, users } from "@/drizzle/schema";
import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { revalidatePath } from "next/cache";
import { hashData } from "@/lib/utils";
import { db } from "@/drizzle/db";

type Props = typeof users.$inferInsert;

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const name = e.get("name") as string;
    const email = e.get("email") as string;
    const regNo = e.get("regNo") as string;
    const phone = e.get("phone") as string;
    const notificationId = e.get("notificationId") as string;
    const pass = e.get("password") as string;
    const photo = e.get("image") as string | File | null;
    const programmeId = e.get("programmeId") as string;
    const start = e.get("startYear") as string;
    const startYear = start ? Number(start) : null;
    const currentYear = e.get("currentStudyYear") as string;
    const currentStudyYear = currentYear ? Number(currentYear) : null;

    const missingFields = [];
    if (!name) missingFields.push("Name");
    if (!email) missingFields.push("Email");
    if (!phone) missingFields.push("Phone Number");
    if (!regNo) missingFields.push("Registration Number");
    if (!pass) missingFields.push("Password");
    if (!startYear || isNaN(startYear)) missingFields.push("Starting Year");
    if (!currentStudyYear || isNaN(currentStudyYear))
      missingFields.push("Study Year");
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

    let image = null;
    if (typeof photo === "string") image = photo;
    else if (photo instanceof File) {
      const ext = photo.type.split("/")[1];

      if (photo.type.startsWith("image/")) {
        const command = new PutObjectCommand({
          Bucket: bucketName,
          Key: `udsm/avatar/${regNo}.${ext}`,
          Body: Buffer.from(await photo.arrayBuffer()),
          ContentType: photo.type,
        });

        const result = await s3.send(command);

        if (
          result?.["$metadata"]?.httpStatusCode &&
          result["$metadata"].httpStatusCode >= 200 &&
          result["$metadata"].httpStatusCode <= 299
        )
          image = `${cloudFrontUrl}/udsm/avatar/${regNo}.${ext}`;
        else return new Response("Failed to upload image!", { status: 400 });
      } else
        return new Response("Only image files are required!", { status: 400 });
    } else image = null;

    const password = hashData(pass);
    const data: Props = {
      name,
      regNo,
      password,
      email,
      phone,
      image,
      notificationIds: notificationId ? [notificationId] : [],
    };
    const res = await db.insert(users).values(data).returning({ id: users.id });
    if (programmeId && currentStudyYear && startYear)
      await db.insert(userProgrammes).values({
        currentStudyYear,
        programmeId,
        startYear,
        userId: res[0].id,
      });

    await db.insert(userRoles).values({ roleId: "student", userId: res[0].id });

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
