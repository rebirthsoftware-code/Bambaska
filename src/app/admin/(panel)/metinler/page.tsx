import type { Metadata } from "next";
import { TextsEditor } from "@/components/admin/TextsEditor";
import { loadForPanel } from "@/lib/panel";

export const metadata: Metadata = { title: "Metinler" };

export default async function TextsAdminPage() {
  const state = await loadForPanel();
  if (!state.content) return state.notice;
  return (
    <>
      <h1 className="sr-only">Metinler</h1>
      <TextsEditor initial={state.content.texts} />
    </>
  );
}
