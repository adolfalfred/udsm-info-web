import { CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { bucketName, cloudFront, distributionId, s3 } from "@/lib/s3";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { NeonDbError } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { events } from "@/drizzle/schema";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function deleteRequest(id: string) {
  try {
    const present = await db.query.posts.findFirst({
      where: (table, { eq }) => eq(table.id, id),
      columns: { media: true },
    });

    if (present?.media) {
      Object.keys(present.media).forEach(async (key) => {
        const { url } = present.media![+key];
        const path = url.replace(/^https?:\/\/[^\/]+\//, "");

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
        )
          console.log(resul["$metadata"]);
      });

      const paths = Object.keys(present.media).map((key) => {
        const { url } = present.media![+key];
        return url.replace(/^https?:\/\/[^\/]+/, "");
      });

      const invalidationCommand = new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: {
          CallerReference:
            `event-${id}` + Math.floor(Math.random() * 90000) + 10000,
          Paths: {
            Quantity: Object.keys(present.media).length,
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

    await db.delete(events).where(eq(events.id, id));
    revalidatePath(`/`, "layout");
    return new Response(`${id}`);
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data deletion failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    if (err instanceof Error) {
      if (err?.message && err.message.includes("uplicate"))
        return new Response("Duplicate entry!", {
          status: 400,
        });
      return new Response(err?.message || "Data deletion failed!", {
        status: 400,
      });
    }
    return new Response("Failed to delete data!", { status: 500 });
  }
}
