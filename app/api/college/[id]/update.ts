import { db } from "@/drizzle/db";
import { ward } from "@/drizzle/schema";
import { NeonDbError } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export default async function patchRequest(request: Request, id: number) {
  try {
    const e = await request.formData();
    const name = e?.get("name") as string;
    const district = e?.get("districtId") as string;
    const districtId = isNaN(Number(district)) ? undefined : Number(district);

    if (!name && !districtId)
      return new Response(`No data to update!`, { status: 400 });

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {};
    if (name) data.name = name;
    if (districtId) data.districtId = districtId;

    const res = await db
      .update(ward)
      .set(data)
      .where(eq(ward.id, id))
      .returning({ name: ward.name, updatedAt: ward.updatedAt });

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

    return Response.json(res[0]);
  } catch (err) {
    console.log(err);
    if (err instanceof NeonDbError)
      return new Response(
        err?.detail || err?.message || "Data update failed!",
        { status: 400 }
      );
    if (err instanceof TypeError)
      return new Response(err.message, { status: 400 });
    return new Response("Failed to update user!", { status: 500 });
  }
}
