import {
  s3,
  bucketName,
  cloudFront,
  cloudFrontUrl,
  distributionId,
} from "@/lib/s3";
import { CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { eventCategories, events } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import getVideoMeta from "@/lib/getVideoMeta";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

type Props = typeof events.$inferInsert;

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.formData();
    const title = e.get("title") as string;
    const content = e.get("content") as string;
    const location = e.get("location") as string;
    const date = e.get("date") as string;
    const startTime = e.get("startTime") as string;
    const endTime = e.get("endTime") as string;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (title) data.title = title;
    if (content) data.content = content;
    if (location) data.location = location;
    if (date) data.date = new Date(date);
    if (startTime) data.startTime = startTime;
    if (endTime) data.endTime = endTime;

    const categoryLength = e?.get("categoryLength") as string;
    const categoryIds = Array.from(
      { length: Number(categoryLength) },
      (_, i) => {
        const categoryIdData = e?.get(`category-${i + 1}`) as string | null;
        const categoryId = isNaN(Number(categoryIdData))
          ? null
          : Number(categoryIdData);
        return { categoryId, eventId: id };
      }
    ).filter(
      (dt): dt is { categoryId: number; eventId: string } => dt !== null
    );
    if (categoryIds.length > 0)
      await db
        .delete(eventCategories)
        .where(eq(eventCategories.eventId, id))
        .then(async () => await db.insert(eventCategories).values(categoryIds));

    const present = await db.query.events.findFirst({
      where: eq(events.id, id),
      columns: {
        media: true,
        organizers: true,
      },
    });

    const mediaLength = e?.get("mediaLength") as string;
    const media = Array.from({ length: Number(mediaLength) }, (_, i) => {
      return e?.get(`media-${i + 1}`) as File | string | null;
    }).filter((dt): dt is File | string => Boolean(dt));

    if (media.length > 0) {
      const uploads = await Promise.all(
        media.map(async (file, i) => {
          if (file instanceof File) {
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
              Key: `udsm/event/${id}-${i + 1}.${ext}`,
              Body: Buffer.from(await file.arrayBuffer()),
              ContentType: file.type,
            });

            const result = await s3.send(command);

            if (
              result?.["$metadata"]?.httpStatusCode &&
              result["$metadata"].httpStatusCode >= 200 &&
              result["$metadata"].httpStatusCode <= 299
            ) {
              const url = `${cloudFrontUrl}/udsm/event/${id}-${i + 1}.${ext}`;
              return { index: i + 1, url, blur, width, height, duration };
            }
          } else if (
            typeof file === "string" &&
            present?.media &&
            present.media[i + 1]
          ) {
            return {
              index: i + 1,
              url: present.media[i + 1].url,
              height: present.media[i + 1].height,
              width: present.media[i + 1].width,
              blur: present.media[i + 1].blur,
              duration: present.media[i + 1].duration,
            };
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
        data.media = files;

        const paths = Object.keys(files).map((key) => {
          const { url } = files![+key];
          return url.replace(/^https?:\/\/[^\/]+/, "");
        });

        const invalidationCommand = new CreateInvalidationCommand({
          DistributionId: distributionId,
          InvalidationBatch: {
            CallerReference:
              `event-${id}` + Math.floor(Math.random() * 90000) + 10000,
            Paths: {
              Quantity: Object.keys(files).length,
              Items: paths,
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

    const organizersLength = e?.get("organizersLength") as string;
    if (organizersLength.length > 0) {
      const organizersArray = await Promise.all(
        Array.from({ length: Number(organizersLength) }, async (_, i) => {
          const organizersName = e?.get(`organizersName-${i + 1}`) as
            | string
            | null;
          const organizersUrl = e?.get(`organizersUrl-${i + 1}`) as
            | string
            | null;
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
              Key: `udsm/event/${id}-organizer-${i + 1}.${ext}`,
              Body: Buffer.from(await organizersImage.arrayBuffer()),
              ContentType: organizersImage.type,
            });

            const result = await s3.send(command);

            if (
              result?.["$metadata"]?.httpStatusCode &&
              result["$metadata"].httpStatusCode >= 200 &&
              result["$metadata"].httpStatusCode <= 299
            ) {
              const url = `${cloudFrontUrl}/udsm/event/${id}-organizer-${
                i + 1
              }.${ext}`;
              if (present?.organizers && present.organizers[i + 1])
                return {
                  index: i + 1,
                  name: organizersName || present?.organizers[i + 1].name,
                  url: organizersUrl || present?.organizers[i + 1].url,
                  image: {
                    url: url || present?.organizers[i + 1].image.url,
                    blur: blur || present?.organizers[i + 1].image.blur,
                    width: width || present?.organizers[i + 1].image.width,
                    height: height || present?.organizers[i + 1].image.height,
                  },
                };
              return {
                index: i + 1,
                name: organizersName,
                url: organizersUrl,
                image: { url, blur, width, height },
              };
            }
          }
          if (present?.organizers && present.organizers[i + 1])
            return {
              index: i + 1,
              name: organizersName || present?.organizers[i + 1].name,
              url: organizersUrl || present?.organizers[i + 1].url,
              image: {
                url: present?.organizers[i + 1].image.url || null,
                blur: blur || present?.organizers[i + 1].image.blur,
                width: width || present?.organizers[i + 1].image.width,
                height: height || present?.organizers[i + 1].image.height,
              },
            };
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
      data.organizers = organizersObject;

      const paths = Object.keys(organizersObject)
        .map((key) => {
          const { image } = organizersObject![+key];
          if (image?.url) return image.url.replace(/^https?:\/\/[^\/]+/, "");
          return null;
        })
        .filter((path) => path !== null);

      const invalidationCommand = new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: {
          CallerReference:
            `event-organizer-${id}` + Math.floor(Math.random() * 90000) + 10000,
          Paths: {
            Quantity: paths.length,
            Items: paths,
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

    const res = await db
      .update(events)
      .set(data)
      .where(eq(events.id, id))
      .returning({ id: events.id });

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
