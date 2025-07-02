import { NeonDbError } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { messages } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import getBlur from "@/lib/getPlaiceholderBlur";
import getVideoMeta from "@/lib/getVideoMeta";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { eq } from "drizzle-orm";

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const content = e.get("content") as string;
    const userId = e.get("userId") as string;
    const chatId = e.get("chatId") as string;
    const media = e.get("media") as File;

    const missingFields = [];
    if (!content && !media) missingFields.push("Content");
    if (!userId) missingFields.push("User Id");
    if (!chatId) missingFields.push("Chat Id");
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
      .insert(messages)
      .values({ content, chatId, userId })
      .returning({ id: messages.id });

    if (media && media instanceof File) {
      const ext = media.type.split("/")[1];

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
        Key: `udsm/message/${res[0].id}.${ext}`,
        Body: Buffer.from(await media.arrayBuffer()),
        ContentType: media.type,
      });

      const result = await s3.send(command);

      if (
        result?.["$metadata"]?.httpStatusCode &&
        result["$metadata"].httpStatusCode >= 200 &&
        result["$metadata"].httpStatusCode <= 299
      ) {
        const url = `${cloudFrontUrl}/udsm/message/${res[0].id}.${ext}`;
        const media = { url, blur, width, height, duration };
        await db
          .update(messages)
          .set({ media })
          .where(eq(messages.id, res[0].id));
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
