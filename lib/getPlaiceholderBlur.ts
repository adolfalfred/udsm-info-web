import { getPlaiceholder } from "plaiceholder";

export default async function getBlur(imageUrl: string, buffer?: ArrayBuffer) {
  try {
    let bufferHolder;
    if (!buffer) {
      const res = await fetch(imageUrl, { next: { revalidate: 0 } });
      if (!res.ok) return null;
      bufferHolder = await res.arrayBuffer();
    } else bufferHolder = buffer;
    const { base64, metadata } = await getPlaiceholder(
      Buffer.from(bufferHolder),
      { size: 30 }
    );
    return { base64, width: metadata.width, height: metadata.height };
  } catch (e) {
    console.log(e);
    return null;
  }
}

export async function getManyBlurs(
  photos: { name: string; imageUrl: string | null }[]
) {
  try {
    const res = await Promise.all(
      photos.map(async (img) => {
        let blur = null;
        if (img?.imageUrl) blur = await getBlur(img.imageUrl);
        return { ...img, blur };
      })
    );
    return res;
  } catch (e) {
    console.log(e);
    const res = photos.map((img) => {
      return { ...img, blur: null };
    });
    return res;
  }
}
