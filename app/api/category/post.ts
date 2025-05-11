import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import { categories } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const name = e.get("name") as string;
    const image = e.get("image") as File;

    const missingFields = [];
    if (!name) missingFields.push("Name");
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
      .insert(categories)
      .values({ name })
      .returning({ id: categories.id });

    const ext = image ? image.type.split("/")[1] : "octet-stream";
    if (image && ext !== "octet-stream") {
      const buffer = await image.arrayBuffer();
      const getBlurData = await getBlur("", buffer);
      let blur = null;
      let width = null;
      let height = null;
      if (getBlurData) {
        blur = getBlurData.base64;
        width = getBlurData.width;
        height = getBlurData.height;
      }
      const command = new PutObjectCommand({
        Bucket: bucketName,
        Key: `udsm/category/${res[0].id}.${ext}`,
        Body: Buffer.from(await image.arrayBuffer()),
        ContentType: image.type,
      });
      const result = await s3.send(command);

      if (
        result &&
        result["$metadata"]?.httpStatusCode !== undefined &&
        result["$metadata"]?.httpStatusCode >= 200 &&
        result["$metadata"]?.httpStatusCode <= 299
      ) {
        const url = `${cloudFrontUrl}/udsm/category/${res[0].id}.${ext}`;
        await db
          .update(categories)
          .set({ image: { url, blur, width, height } })
          .where(eq(categories.id, res[0].id));
      } else {
        revalidatePath("/", "layout");
        return new Response("Failed to upload image!", { status: 201 });
      }
    }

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
