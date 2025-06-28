import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { userProgrammes, users } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { revalidatePath } from "next/cache";
import { hashData } from "@/lib/utils";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const present = await db.query.users.findFirst({
      where: eq(users.id, id),
      columns: {
        id: false,
        password: false,
        updatedAt: false,
        createdAt: false,
        emailVerified: false,
      },
      with: {
        programme: true,
      },
    });
    if (!present)
      return new Response("Account does not exist!", { status: 400 });

    const e = await request.formData();
    const name = e.get("name") as string;
    const email = e.get("email") as string;
    const phone = e.get("phone") as string;
    const pass = e.get("password") as string;
    const photo = e.get("image") as string | File | null;
    const programmeId = e.get("programmeId") as string;
    const start = e.get("startYear") as string;
    const startYear = start ? Number(start) : null;
    const currentYear = e.get("currentStudyYear") as string;
    const currentStudyYear = currentYear ? Number(currentYear) : null;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (name) data.name = name;
    if (email) data.email = email;
    if (phone) data.phone = phone;
    if (pass) data.password = hashData(pass);
    if (photo) {
      if (typeof photo === "string") data.image = photo;
      else if (photo instanceof File) {
        const ext = photo.type.split("/")[1];

        if (photo.type.startsWith("image/")) {
          const command = new PutObjectCommand({
            Bucket: bucketName,
            Key: `udsm/avatar/${present.regNo}.${ext}`,
            Body: Buffer.from(await photo.arrayBuffer()),
            ContentType: photo.type,
          });

          const result = await s3.send(command);

          if (
            result?.["$metadata"]?.httpStatusCode &&
            result["$metadata"].httpStatusCode >= 200 &&
            result["$metadata"].httpStatusCode <= 299
          )
            data.image = `${cloudFrontUrl}/udsm/avatar/${present.regNo}.${ext}`;
          else return new Response("Failed to upload image!", { status: 400 });
        } else
          return new Response("Only image files are required!", {
            status: 400,
          });
      }
    }

    const res = await db
      .update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning({ id: users.id });

    if (programmeId || currentStudyYear || startYear)
      await db
        .update(userProgrammes)
        .set({
          currentStudyYear:
            currentStudyYear || present.programme[0].currentStudyYear,
          programmeId: programmeId || present.programme[0].programmeId,
          startYear: startYear || present.programme[0].startYear,
          userId: res[0].id,
        })
        .where(eq(userProgrammes.userId, id));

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
    return new Response("Failed to update user!", { status: 500 });
  }
}
