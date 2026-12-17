import { MAX_UPLOAD_BYTES } from "@/lib/config";

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/**
 * Shrinks a photo in the browser before it is sent, so a phone picture of
 * several megabytes becomes a few hundred kilobytes. WebP where the browser
 * can write it; otherwise JPEG (or PNG when the source may be transparent).
 */
async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  try {
    for (const maxSide of [1800, 1400, 1000]) {
      const scale = Math.min(
        1,
        maxSide / Math.max(bitmap.width, bitmap.height),
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas
        .getContext("2d")
        ?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      let blob = await toBlob(canvas, "image/webp", 0.84);
      if (blob?.type !== "image/webp") {
        const fallback = file.type === "image/png" ? "image/png" : "image/jpeg";
        blob = await toBlob(canvas, fallback, 0.86);
      }
      if (blob && blob.size <= MAX_UPLOAD_BYTES) return blob;
    }
  } finally {
    bitmap.close();
  }
  throw new Error("Görsel küçültülemedi. Daha küçük bir dosya deneyin.");
}

/** Sends one file to the panel's upload endpoint and returns the link to store. */
export async function uploadMedia(
  file: File,
  kind: "image" | "video",
): Promise<string> {
  let body: Blob = file;
  if (kind === "image") {
    if (!file.type.startsWith("image/"))
      throw new Error("Bir görsel dosyası seçin.");
    try {
      body = await shrinkImage(file);
    } catch (err) {
      if (err instanceof Error && err.message.startsWith("Görsel")) throw err;
      throw new Error("Bu görsel açılamadı. JPG, PNG ya da WebP deneyin.");
    }
  } else {
    if (file.type !== "video/mp4" && file.type !== "video/webm")
      throw new Error("Video MP4 biçiminde olmalı.");
    if (file.size > MAX_UPLOAD_BYTES)
      throw new Error(
        `Video ${(file.size / 1024 / 1024).toFixed(1)} MB. Panelden en fazla 4 MB yüklenebilir; daha büyük videoyu depoya ekleyip bağlantısını yapıştırın.`,
      );
  }

  const form = new FormData();
  form.append("file", body, kind === "image" ? "gorsel" : "video");
  let response: Response;
  try {
    response = await fetch("/api/admin/upload", { method: "POST", body: form });
  } catch {
    throw new Error("Bağlantı kurulamadı. İnternetinizi kontrol edin.");
  }
  const data = (await response.json().catch(() => null)) as {
    url?: string;
    error?: string;
  } | null;
  if (!response.ok || !data?.url)
    throw new Error(data?.error || "Yüklenemedi. Tekrar deneyin.");
  return data.url;
}
