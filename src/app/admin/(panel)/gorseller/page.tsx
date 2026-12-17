import type { Metadata } from "next";
import { MediaEditor } from "@/components/admin/MediaEditor";
import { CONTENT_REPO } from "@/lib/config";
import { loadForPanel } from "@/lib/panel";

export const metadata: Metadata = { title: "Görseller" };

export default async function MediaAdminPage() {
  const state = await loadForPanel();
  if (!state.content) return state.notice;
  const { media, gallery, instagram } = state.content;
  return (
    <>
      <h1 className="sr-only">Görseller ve videolar</h1>
      <MediaEditor
        initial={{ media, gallery, instagram }}
        repo={CONTENT_REPO}
      />
    </>
  );
}
