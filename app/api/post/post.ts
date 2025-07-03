import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import getVideoMeta from "@/lib/getVideoMeta";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import {
  postCategories,
  postColleges,
  postDepartments,
  postUnits,
  postProgrammes,
  posts,
  unitUsers,
} from "@/drizzle/schema";

type Props = typeof posts.$inferInsert;

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const type = e.get("type") as Props["type"];
    const title = e.get("title") as string;
    const content = e.get("content") as string;
    const userId = e.get("userId") as string;

    const available = e.get("availability") as string;
    const availability = available
      ? available === "true"
        ? true
        : false
      : false;

    const mediaLength = e?.get("mediaLength") as string;
    const media = Array.from({ length: Number(mediaLength) }, (_, i) => {
      return e?.get(`media-${i + 1}`) as File | null;
    }).filter((dt): dt is File => Boolean(dt));

    const missingFields = [];
    if (!type) missingFields.push("Type");
    if (!userId) missingFields.push("User");
    if (media.length === 0 && !content)
      missingFields.push("Media file(s) and/or Content");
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
      type,
      availability,
      content,
      title,
      userId,
    };

    const res = await db.insert(posts).values(data).returning({ id: posts.id });

    const categoryLength = e?.get("categoryLength") as string;
    const categoryIds = Array.from(
      { length: Number(categoryLength) },
      (_, i) => {
        const categoryIdData = e?.get(`categoryId-${i + 1}`) as string | null;
        const categoryId = isNaN(Number(categoryIdData))
          ? null
          : Number(categoryIdData);
        return { categoryId, postId: res[0].id };
      }
    ).filter((dt): dt is { categoryId: number; postId: string } => dt !== null);
    if (categoryIds.length > 0)
      await db.insert(postCategories).values(categoryIds);

    const unitLength = e?.get("unitLength") as string;
    const unitIds = Array.from({ length: Number(unitLength) }, (_, i) => {
      const unitId = e?.get(`unitId-${i + 1}`) as string | null;
      return { unitId, postId: res[0].id };
    }).filter((dt): dt is { unitId: string; postId: string } => dt !== null);
    if (unitIds.length > 0) {
      await db
        .insert(postUnits)
        .values(unitIds)
        .returning({ id: postUnits.unitId });

      const results = await Promise.all(
        unitIds
          .map(async (element) => {
            const dt = await db.query.unitUsers.findMany({
              where: eq(unitUsers.unitId, element.unitId),
              columns: {
                unitId: false,
                userId: false,
              },
              with: {
                user: {
                  columns: {
                    notificationIds: true,
                  },
                },
              },
            });
            return dt;
          })
          .flat()
      );
      const flatResults = results
        .flat()
        .map((id) => id.user.notificationIds)
        .flat();

      try {
        await fetch(`https://udsmtaarifalive.adlewolf.com/notify`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            pushTokens: flatResults,
            sound: "default",
            title: "New Post",
            body: content || "Open Post",
            data: res[0]?.id
              ? {
                  url: `/(stack)/(protected)/(tabs)/news/${res[0]?.id}`,
                }
              : {},
          }),
        });
      } catch (e) {
        console.log(e);
      }
    }

    const collegeLength = e?.get("collegeLength") as string;
    const collegeIds = Array.from({ length: Number(collegeLength) }, (_, i) => {
      const collegeId = e?.get(`collegeId-${i + 1}`) as string | null;
      return { collegeId, postId: res[0].id };
    }).filter((dt): dt is { collegeId: string; postId: string } => dt !== null);
    if (collegeIds.length > 0) await db.insert(postColleges).values(collegeIds);

    const departmentLength = e?.get("departmentLength") as string;
    const departmentIds = Array.from(
      { length: Number(departmentLength) },
      (_, i) => {
        const departmentId = e?.get(`departmentId-${i + 1}`) as string | null;
        return { departmentId, postId: res[0].id };
      }
    ).filter(
      (dt): dt is { departmentId: string; postId: string } => dt !== null
    );
    if (departmentIds.length > 0)
      await db.insert(postDepartments).values(departmentIds);

    const programmeLength = e?.get("programmeLength") as string;
    const programmeIds = Array.from(
      { length: Number(programmeLength) },
      (_, i) => {
        const programmeId = e?.get(`programmeId-${i + 1}`) as string | null;
        const programmeYear = e?.get(`programmeYear-${i + 1}`) as string | null;
        return {
          programmeId,
          postId: res[0].id,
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
      await db.insert(postProgrammes).values(programmeIds);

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
            Key: `udsm/post/${res[0].id}-${i + 1}.${ext}`,
            Body: Buffer.from(await file.arrayBuffer()),
            ContentType: file.type,
          });

          const result = await s3.send(command);

          if (
            result?.["$metadata"]?.httpStatusCode &&
            result["$metadata"].httpStatusCode >= 200 &&
            result["$metadata"].httpStatusCode <= 299
          ) {
            const url = `${cloudFrontUrl}/udsm/post/${res[0].id}-${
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
          .update(posts)
          .set({ media: files })
          .where(eq(posts.id, res[0].id));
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
