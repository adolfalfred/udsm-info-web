import { CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { cloudFront, cloudFrontUrl, distributionId } from "@/lib/s3";
import { NeonDbError } from "@neondatabase/serverless";
import { categories } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export default async function deleteRequest(id: number) {
  try {
    const present = await db
      .delete(categories)
      .where(eq(categories.id, id))
      .returning({ image: categories.image });

    if (
      present.length > 0 &&
      present[0]?.image &&
      present[0].image?.url &&
      present[0].image.url.includes(cloudFrontUrl)
    ) {
      const path = present[0].image.url.replace(/^https?:\/\/[^\/]+/, "");
      const invalidationCommand = new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: {
          CallerReference:
            `category-${id}` + Math.floor(Math.random() * 90000) + 10000,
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
