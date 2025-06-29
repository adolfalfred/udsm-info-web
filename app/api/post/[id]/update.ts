import {
  posts,
  postUnits,
  postColleges,
  postProgrammes,
  postCategories,
  postDepartments,
} from "@/drizzle/schema";
import {
  s3,
  bucketName,
  cloudFront,
  cloudFrontUrl,
  distributionId,
} from "@/lib/s3";
import { CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import getVideoMeta from "@/lib/getVideoMeta";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

type Props = typeof posts.$inferInsert;

export default async function patchRequest(request: Request, id: string) {
  try {
    const e = await request.formData();
    const type = e.get("type") as Props["type"];
    const title = e.get("title") as string;
    const content = e.get("content") as string;

    const available = e.get("availability") as string;
    const availability = available
      ? available === "true"
        ? true
        : false
      : false;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (type) data.type = type;
    if (title) data.title = title;
    if (content) data.content = content;
    if (availability) data.availability = availability;

    const categoryLength = e?.get("categoryLength") as string;
    const categoryIds = Array.from(
      { length: Number(categoryLength) },
      (_, i) => {
        const categoryIdData = e?.get(`categoryId-${i + 1}`) as string | null;
        const categoryId = isNaN(Number(categoryIdData))
          ? null
          : Number(categoryIdData);
        return { categoryId, postId: id };
      }
    ).filter((dt): dt is { categoryId: number; postId: string } => dt !== null);
    if (categoryIds.length > 0)
      await db
        .delete(postCategories)
        .where(eq(postCategories.postId, id))
        .then(async () => await db.insert(postCategories).values(categoryIds));

    const unitLength = e?.get("unitLength") as string;
    const unitIds = Array.from({ length: Number(unitLength) }, (_, i) => {
      const unitId = e?.get(`unitId-${i + 1}`) as string | null;
      return { unitId, postId: id };
    }).filter((dt): dt is { unitId: string; postId: string } => dt !== null);
    if (unitIds.length > 0)
      await db
        .delete(postUnits)
        .where(eq(postUnits.postId, id))
        .then(async () => await db.insert(postUnits).values(unitIds));

    const collegeLength = e?.get("collegeLength") as string;
    const collegeIds = Array.from({ length: Number(collegeLength) }, (_, i) => {
      const collegeId = e?.get(`collegeId-${i + 1}`) as string | null;
      return { collegeId, postId: id };
    }).filter((dt): dt is { collegeId: string; postId: string } => dt !== null);
    if (collegeIds.length > 0)
      await db
        .delete(postColleges)
        .where(eq(postColleges.postId, id))
        .then(async () => await db.insert(postColleges).values(collegeIds));

    const departmentLength = e?.get("departmentLength") as string;
    const departmentIds = Array.from(
      { length: Number(departmentLength) },
      (_, i) => {
        const departmentId = e?.get(`departmentId-${i + 1}`) as string | null;
        return { departmentId, postId: id };
      }
    ).filter(
      (dt): dt is { departmentId: string; postId: string } => dt !== null
    );
    if (departmentIds.length > 0)
      await db
        .delete(postDepartments)
        .where(eq(postDepartments.postId, id))
        .then(
          async () => await db.insert(postDepartments).values(departmentIds)
        );

    const programmeLength = e?.get("programmeLength") as string;
    const programmeIds = Array.from(
      { length: Number(programmeLength) },
      (_, i) => {
        const programmeId = e?.get(`programmeId-${i + 1}`) as string | null;
        const programmeYear = e?.get(`programmeYear-${i + 1}`) as string | null;
        return {
          programmeId,
          postId: id,
          programmeYear: isNaN(Number(programmeYear))
            ? null
            : Number(programmeYear),
        };
      }
    ).filter(
      (
        dt
      ): dt is { programmeId: string; postId: string; programmeYear: number } =>
        dt !== null
    );
    if (programmeIds.length > 0)
      await db
        .delete(postProgrammes)
        .where(eq(postProgrammes.postId, id))
        .then(async () => await db.insert(postProgrammes).values(programmeIds));

    const mediaLength = e?.get("mediaLength") as string;
    const media = Array.from({ length: Number(mediaLength) }, (_, i) => {
      return e?.get(`media-${i + 1}`) as File | string | null;
    }).filter((dt): dt is File | string => Boolean(dt));

    if (media.length > 0) {
      const present = await db.query.posts.findFirst({
        where: eq(posts.id, id),
        columns: {
          media: true,
        },
      });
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
              Key: `udsm/post/${id}-${i + 1}.${ext}`,
              Body: Buffer.from(await file.arrayBuffer()),
              ContentType: file.type,
            });

            const result = await s3.send(command);

            if (
              result?.["$metadata"]?.httpStatusCode &&
              result["$metadata"].httpStatusCode >= 200 &&
              result["$metadata"].httpStatusCode <= 299
            ) {
              const url = `${cloudFrontUrl}/udsm/post/${id}-${i + 1}.${ext}`;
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
              `post-${id}` + Math.floor(Math.random() * 90000) + 10000,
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

    const res = await db
      .update(posts)
      .set(data)
      .where(eq(posts.id, id))
      .returning({ id: posts.id });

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
