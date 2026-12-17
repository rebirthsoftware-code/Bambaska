import { isAdmin } from "@/lib/auth";
import { MAX_UPLOAD_BYTES } from "@/lib/config";
import { storeMedia } from "@/lib/content";
import { GitHubError } from "@/lib/github";

const json = (body: unknown, status = 200) => Response.json(body, { status });

/** Receives one image or video from the panel and returns the link to use for it. */
export async function POST(request: Request) {
  if (!(await isAdmin()))
    return json({ error: "Oturumunuz sona ermiş. Yeniden giriş yapın." }, 401);

  // The session cookie is SameSite=Lax; this is a second check that the form came from the panel.
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host)
    return json({ error: "İstek reddedildi." }, 403);

  if (
    Number(request.headers.get("content-length")) >
    MAX_UPLOAD_BYTES + 64 * 1024
  )
    return json({ error: "Dosya 4 MB sınırını aşıyor." }, 413);

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return json({ error: "Dosya okunamadı." }, 400);
  }
  if (!(file instanceof File)) return json({ error: "Dosya bulunamadı." }, 400);

  try {
    const url = await storeMedia({
      type: file.type,
      bytes: Buffer.from(await file.arrayBuffer()),
    });
    return json({ url });
  } catch (err) {
    console.error("[admin] upload failed", err);
    if (err instanceof GitHubError)
      return json(
        { error: "Dosya depoya yazılamadı. GitHub anahtarını kontrol edin." },
        502,
      );
    return json(
      {
        error:
          err instanceof Error && err.message ? err.message : "Yüklenemedi.",
      },
      400,
    );
  }
}
