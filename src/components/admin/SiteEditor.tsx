"use client";

import { saveSite } from "@/app/admin/actions";
import { siteFields, type SiteInfo } from "@/content/schema";
import { cardCls, Field, inputCls, SaveBar, useDraft } from "./ui";

export function SiteEditor({ initial }: { initial: SiteInfo }) {
  const draft = useDraft(initial, saveSite);
  const set = (key: keyof SiteInfo, value: string) =>
    draft.set((s) => ({
      ...s,
      [key]: key === "foundedYear" ? Number(value) || 0 : value,
    }));

  return (
    <>
      <div className={`${cardCls} space-y-5 p-4`}>
        {siteFields.map((f) => (
          <Field key={f.key} label={f.label} hint={f.hint}>
            {f.multiline ? (
              <textarea
                rows={3}
                className={inputCls}
                value={String(draft.value[f.key])}
                onChange={(e) => set(f.key, e.target.value)}
              />
            ) : (
              <input
                type={f.type === "number" ? "text" : (f.type ?? "text")}
                inputMode={
                  f.type === "number"
                    ? "numeric"
                    : f.type === "tel"
                      ? "tel"
                      : f.type === "url"
                        ? "url"
                        : undefined
                }
                autoComplete="off"
                className={inputCls}
                value={String(draft.value[f.key] || "")}
                onChange={(e) => set(f.key, e.target.value)}
              />
            )}
          </Field>
        ))}
      </div>
      <SaveBar
        dirty={draft.dirty}
        pending={draft.pending}
        status={draft.status}
        onSave={draft.submit}
        onReset={draft.reset}
      />
    </>
  );
}
