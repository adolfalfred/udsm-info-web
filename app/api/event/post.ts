import { eventCategories, events } from "@/drizzle/schema";
import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import getVideoMeta from "@/lib/getVideoMeta";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

type Props = typeof events.$inferInsert;

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const title = e.get("title") as string;
    const content = e.get("content") as string;
    const location = e.get("location") as string;
    const date = e.get("date") as string;
    const startTime = e.get("startTime") as string;
    const endTime = e.get("endTime") as string;
    const userId = e.get("userId") as string;

    const mediaLength = e?.get("mediaLength") as string;
    const media = Array.from({ length: Number(mediaLength) }, (_, i) => {
      return e?.get(`media-${i + 1}`) as File | null;
    }).filter((dt): dt is File => Boolean(dt));

    const missingFields = [];
    if (!title) missingFields.push("Title");
    if (!content) missingFields.push("Content");
    if (!userId) missingFields.push("User Id");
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

    const data: Props = {
      content,
      title,
      location,
      date: new Date(date),
      startTime,
      endTime,
      userId,
    };

    const res = await db
      .insert(events)
      .values(data)
      .returning({ id: events.id });

    const categoryLength = e?.get("categoryLength") as string;
    const categoryIds = Array.from(
      { length: Number(categoryLength) },
      (_, i) => {
        const categoryIdData = e?.get(`category-${i + 1}`) as string | null;
        const categoryId = isNaN(Number(categoryIdData))
          ? null
          : Number(categoryIdData);
        return { categoryId, eventId: res[0].id };
      }
    ).filter(
      (dt): dt is { categoryId: number; eventId: string } => dt !== null
    );
    if (categoryIds.length > 0)
      await db.insert(eventCategories).values(categoryIds);

    if (media.length > 0) {
      const uploads = await Promise.all(
        media.map(async (file, i) => {
          const ext = file ? file.type.split("/")[1] : "octet-stream";
          if (!file || ext === "octet-stream") return null;

          const getImageData = file.type.startsWith("image/")
            ? await getBlur("", await file.arrayBuffer())
            : null;

          const getVideoData = file.type.startsWith("video/")
            ? await getVideoMeta(file)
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
            Key: `udsm/event/${res[0].id}-${i + 1}.${ext}`,
            Body: Buffer.from(await file.arrayBuffer()),
            ContentType: file.type,
          });

          const result = await s3.send(command);

          if (
            result?.["$metadata"]?.httpStatusCode &&
            result["$metadata"].httpStatusCode >= 200 &&
            result["$metadata"].httpStatusCode <= 299
          ) {
            const url = `${cloudFrontUrl}/udsm/event/${res[0].id}-${
              i + 1
            }.${ext}`;
            return { index: i + 1, url, blur, width, height, duration };
          }

          return null;
        })
      );

      if (uploads.length > 0) {
        const files: Props["media"] = {};
        uploads.forEach((item) => {
          if (item) {
            files[item.index] = {
              url: item.url,
              blur: item.blur,
              width: item.width,
              height: item.height,
              duration: item.duration,
            };
          }
        });
        await db
          .update(events)
          .set({ media: files })
          .where(eq(events.id, res[0].id));
      }
    }

    const organizersLength = e?.get("organizersLength") as string;
    const organizersArray = await Promise.all(
      Array.from({ length: Number(organizersLength) }, async (_, i) => {
        const organizersName = e?.get(`organizersName-${i + 1}`) as string;
        const organizersUrl = e?.get(`organizersUrl-${i + 1}`) as string;
        const organizersImage = e?.get(
          `organizersImage-${i + 1}`
        ) as File | null;

        let blur = null;
        let width = null;
        let height = null;
        if (
          organizersImage &&
          organizersImage.type.split("/")[1] !== "octet-stream"
        ) {
          const ext = organizersImage.type.split("/")[1];
          const getImageData = organizersImage.type.startsWith("image/")
            ? await getBlur("", await organizersImage.arrayBuffer())
            : null;

          if (getImageData) {
            blur = getImageData.base64;
            width = getImageData.width;
            height = getImageData.height;
          }

          const command = new PutObjectCommand({
            Bucket: bucketName,
            Key: `udsm/event/${res[0].id}-organizer-${i + 1}.${ext}`,
            Body: Buffer.from(await organizersImage.arrayBuffer()),
            ContentType: organizersImage.type,
          });

          const result = await s3.send(command);

          if (
            result?.["$metadata"]?.httpStatusCode &&
            result["$metadata"].httpStatusCode >= 200 &&
            result["$metadata"].httpStatusCode <= 299
          ) {
            const url = `${cloudFrontUrl}/udsm/event/${res[0].id}-organizer-${
              i + 1
            }.${ext}`;
            return {
              index: i + 1,
              name: organizersName,
              url: organizersUrl,
              image: { url, blur, width, height },
            };
          }
        }
        return {
          index: i + 1,
          name: organizersName,
          url: organizersUrl,
          image: { url: null, blur, width, height },
        };
      })
    );

    const organizersObject = Object.fromEntries(
      organizersArray.map((org) => [org.index, org])
    );

    await db
      .update(events)
      .set({ organizers: organizersObject })
      .where(eq(events.id, res[0].id));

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
