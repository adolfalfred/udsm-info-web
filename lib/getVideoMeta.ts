export default async function getVideoMeta(file: File): Promise<{
  width: number;
  height: number;
  thumbnail: string;
  duration: number;
} | null> {
  try {
    return await new Promise((resolve) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;
      video.playsInline = true;
      video.src = URL.createObjectURL(file);

      video.onloadedmetadata = () => {
        const seekTime = Math.min(1, video.duration);
        video.currentTime = seekTime;

        video.onseeked = () => {
          try {
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const ctx = canvas.getContext("2d");
            if (!ctx) return resolve(null);

            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const thumbnail = canvas.toDataURL("image/jpeg", 0.8);

            URL.revokeObjectURL(video.src);

            resolve({
              width: video.videoWidth,
              height: video.videoHeight,
              thumbnail,
              duration: video.duration,
            });
          } catch (e) {
            console.log(e);
            resolve(null);
          }
        };
      };

      video.onerror = (e) => {
        console.log(e);
        resolve(null);
      };
    });
  } catch (e) {
    console.log(e);
    return null;
  }
}
