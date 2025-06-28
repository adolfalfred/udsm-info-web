import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import { categories } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: number) {
  try {
    const e = await request.formData();
    const name = e.get("name") as string;
    const image = e.get("image") as File;
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (name) data.name = name;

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
        Key: `udsm/category/${id}.${ext}`,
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
        const url = `${cloudFrontUrl}/udsm/category/${id}.${ext}`;
        data.image = { url, blur, width, height };
      }
    }

    const res = await db
      .update(categories)
      .set(data)
      .where(eq(categories.id, id))
      .returning({ id: categories.id });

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
