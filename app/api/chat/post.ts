import { bucketName, cloudFrontUrl, s3 } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { chatMembers, chats } from "@/drizzle/schema";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import getBlur from "@/lib/getPlaiceholderBlur";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";

type Props = typeof chats.$inferInsert;

export default async function postRequest(request: Request) {
  try {
    const e = await request.formData();
    const name = e.get("name") as string;
    const description = e.get("description") as string;
    const image = e.get("image") as File;
    const type = e.get("type") as Props["type"];
    const userId = e.get("userId") as string;

    const missingFields = [];
    if (!userId) missingFields.push("User");
    if (!name) missingFields.push("Name");
    if (!type || (type !== "chat" && type !== "group"))
      missingFields.push("Type");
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

    if (type === "chat" && name) {
      const present = await db.query.chats.findFirst({
        where: and(eq(chats.name, name), eq(chats.type, "chat")),
        columns: {
          name: true,
        },
      });
      if (present) return new Response(`Chat already exists!`, { status: 400 });
    }

    const res = await db
      .insert(chats)
      .values({ name, description, type })
      .returning({ id: chats.id });

    if (image && image instanceof File && image.type.startsWith("image/")) {
      const ext = image.type.split("/")[1];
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
        Key: `udsm/chat/${res[0].id}.${ext}`,
        Body: Buffer.from(await image.arrayBuffer()),
        ContentType: image.type,
      });

      const result = await s3.send(command);

      if (
        result?.["$metadata"]?.httpStatusCode &&
        result["$metadata"].httpStatusCode >= 200 &&
        result["$metadata"].httpStatusCode <= 299
      ) {
        const url = `${cloudFrontUrl}/udsm/chat/${res[0].id}.${ext}`;
        const image = { url, blur, width, height };
        await db.update(chats).set({ image }).where(eq(chats.id, res[0].id));
      }
    }

    const members: (typeof chatMembers.$inferInsert)[] = [
      {
        chatId: res[0].id,
        userId: userId,
        isAdmin: type === "group" ? true : false,
      },
    ];

    const userLength = e?.get("userLength") as string;
    const userIds = Array.from({ length: Number(userLength) }, (_, i) => {
      const userId = e?.get(`userId-${i + 1}`) as string | null;
      return { userId, chatId: res[0].id };
    }).filter((dt): dt is { chatId: string; userId: string } => dt !== null);

    for (const user of userIds) members.push({ ...user, isAdmin: false });

    await db.insert(chatMembers).values(members);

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
