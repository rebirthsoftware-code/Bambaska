import type { Metadata } from "next";
import { MenuEditor } from "@/components/admin/MenuEditor";
import { CONTENT_REPO } from "@/lib/config";
import { loadForPanel } from "@/lib/panel";

export const metadata: Metadata = { title: "Menü ve fiyatlar" };

export default async function MenuAdminPage() {
  const state = await loadForPanel();
  if (!state.content) return state.notice;
  return (
    <>
      <h1 className="sr-only">Menü ve fiyatlar</h1>
      <MenuEditor initial={state.content.menu} repo={CONTENT_REPO} />
    </>
  );
}
