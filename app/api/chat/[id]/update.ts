import {
  bucketName,
  cloudFront,
  cloudFrontUrl,
  distributionId,
  s3,
} from "@/lib/s3";
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { NeonDbError } from "@neondatabase/serverless";
import getBlur from "@/lib/getPlaiceholderBlur";
import { revalidatePath } from "next/cache";
import { chats } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.formData();
    const name = e.get("name") as string;
    const description = e.get("description") as string;
    const image = e.get("image") as File;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (name) data.name = name;
    if (description) data.description = description;

    if (image && image instanceof File && image.type.startsWith("image/")) {
      const present = await db.query.chats.findFirst({
        where: eq(chats.id, id),
        columns: { image: true },
      });
      if (!present)
        return new Response("Message does not exist!", { status: 400 });

      const ext = image.type.split("/")[1];

      if (present?.image && present.image?.url) {
        const pathname = new URL(present.image.url).pathname;
        const parts = pathname.split(".");
        const oldExt = parts.length > 1 ? parts.pop() : null;

        if (oldExt && oldExt !== ext) {
          const path = present.image.url.replace(/^https?:\/\/[^\/]+\//, "");
          const deleteCommand = new DeleteObjectCommand({
            Bucket: bucketName,
            Key: path,
          });
          const resul = await s3.send(deleteCommand);
          if (
            resul &&
            resul["$metadata"]?.httpStatusCode !== undefined &&
            (resul["$metadata"]?.httpStatusCode < 200 ||
              resul["$metadata"]?.httpStatusCode > 299)
          ) {
            console.log(resul["$metadata"]);
            return new Response("Failed to delete previous image!", {
              status: 500,
            });
          }
        }
      }

      const getImageData = await getBlur("", await image.arrayBuffer());

      let blur = null;
      let width = null;
      let height = null;

      if (getImageData) {
        blur = getImageData.base64;
        width = getImageData.width;
        height = getImageData.height;
      }

      const command = new PutObjectCommand({
        Bucket: bucketName,
        Key: `udsm/chat/${id}.${ext}`,
        Body: Buffer.from(await image.arrayBuffer()),
        ContentType: image.type,
      });

      const result = await s3.send(command);

      if (
        result?.["$metadata"]?.httpStatusCode &&
        result["$metadata"].httpStatusCode >= 200 &&
        result["$metadata"].httpStatusCode <= 299
      ) {
        const url = `${cloudFrontUrl}/udsm/chat/${id}.${ext}`;
        data.image = { url, blur, width, height };

        if (present?.image && present.image?.url) {
          const path = present.image.url.replace(/^https?:\/\/[^\/]+/, "");
          const invalidationCommand = new CreateInvalidationCommand({
            DistributionId: distributionId,
            InvalidationBatch: {
              CallerReference:
                `chat-${id}` + Math.floor(Math.random() * 90000) + 10000,
              Paths: {
                Quantity: 1,
                Items: [path],
              },
            },
          });
          const result2 = await cloudFront.send(invalidationCommand);
          if (
            result2 &&
            result2["$metadata"]?.httpStatusCode !== undefined &&
            result2["$metadata"]?.httpStatusCode < 200 &&
            result2["$metadata"]?.httpStatusCode > 299
          )
            console.log(result2["$metadata"]);
        }
      }
    }

    const res = await db
      .update(chats)
      .set(data)
      .where(eq(chats.id, id))
      .returning({ id: chats.id });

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
