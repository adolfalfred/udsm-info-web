import { db } from "@/drizzle/db";
import { ward } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export default async function deleteRequest(id: number) {
  try {
    await db.delete(ward).where(eq(ward.id, id));

    revalidatePath(`/`);
    revalidatePath(`/en`);
    revalidatePath(`/sw`);
    revalidatePath(`/buildings`);
    revalidatePath(`/en/buildings`);
    revalidatePath(`/sw/buildings`);
    revalidatePath(`/buildings/[slug]`, "page");
    revalidatePath(`/en/buildings/[slug]`, "page");
    revalidatePath(`/sw/buildings/[slug]`, "page");
    revalidatePath(`/property`);
    revalidatePath(`/en/property`);
    revalidatePath(`/sw/property`);
    revalidatePath(`/property/[slug]`, "page");
    revalidatePath(`/en/property/[slug]`, "page");
    revalidatePath(`/sw/property/[slug]`, "page");

    return new Response(`${id}`);
  } catch (err) {
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data deletion failed!",
        { status: 500 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    return new Response("Failed to delete user!", { status: 500 });
  }
}
