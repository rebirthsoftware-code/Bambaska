import { readFile } from "node:fs/promises";
import { devMediaPath, storeKind } from "@/lib/content";

const TYPES: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  png: "image/png",
  avif: "image/avif",
  mp4: "video/mp4",
  webm: "video/webm",
};

/** Serves uploads kept on disk. Only exists for local development (CONTENT_STORE=file). */
export async function GET(
  _: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const type = TYPES[name.split(".").pop() ?? ""];
  if (storeKind() !== "file" || !type || !/^[a-z0-9-]+\.[a-z0-9]+$/.test(name))
    return new Response(null, { status: 404 });
  try {
    return new Response(new Uint8Array(await readFile(devMediaPath(name))), {
      headers: { "content-type": type },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
