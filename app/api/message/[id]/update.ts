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
import getVideoMeta from "@/lib/getVideoMeta";
import { revalidatePath } from "next/cache";
import { messages } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.formData();
    const content = e.get("content") as string;
    const media = e.get("media") as File;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (content) data.content = content;

    if (media && media instanceof File) {
      const present = await db.query.messages.findFirst({
        where: eq(messages.id, id),
        columns: { media: true },
      });
      if (!present)
        return new Response("Message does not exist!", { status: 400 });

      const ext = media.type.split("/")[1];

      if (present?.media && present.media?.url) {
        const pathname = new URL(present.media.url).pathname;
        const parts = pathname.split(".");
        const oldExt = parts.length > 1 ? parts.pop() : null;

        if (oldExt && oldExt !== ext) {
          const path = present.media.url.replace(/^https?:\/\/[^\/]+\//, "");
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

      const getImageData = media.type.startsWith("image/")
        ? await getBlur("", await media.arrayBuffer())
        : null;

      const getVideoData = media.type.startsWith("video/")
        ? await getVideoMeta(media)
        : null;

      let blur = null;
      let width = null;
      let height = null;
      let duration = null;

      if (getImageData) {
        blur = getImageData.base64;
        width = getImageData.width;
        height = getImageData.height;
      }

      if (getVideoData) {
        blur = getVideoData.thumbnail;
        width = getVideoData.width;
        height = getVideoData.height;
        duration = getVideoData.duration;
      }

      const command = new PutObjectCommand({
        Bucket: bucketName,
        Key: `udsm/message/${id}.${ext}`,
        Body: Buffer.from(await media.arrayBuffer()),
        ContentType: media.type,
      });

      const result = await s3.send(command);

      if (
        result?.["$metadata"]?.httpStatusCode &&
        result["$metadata"].httpStatusCode >= 200 &&
        result["$metadata"].httpStatusCode <= 299
      ) {
        const url = `${cloudFrontUrl}/udsm/message/${id}.${ext}`;
        data.media = { url, blur, width, height, duration };

        if (present?.media && present.media?.url) {
          const path = present.media.url.replace(/^https?:\/\/[^\/]+/, "");
          const invalidationCommand = new CreateInvalidationCommand({
            DistributionId: distributionId,
            InvalidationBatch: {
              CallerReference:
                `message-${id}` + Math.floor(Math.random() * 90000) + 10000,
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
      .update(messages)
      .set(data)
      .where(eq(messages.id, id))
      .returning({ id: messages.id });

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
