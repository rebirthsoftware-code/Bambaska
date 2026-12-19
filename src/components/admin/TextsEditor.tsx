"use client";

import { useState } from "react";
import { saveTexts } from "@/app/admin/actions";
import { textFields } from "@/content/schema";
import { cardCls, Chips, Field, inputCls, SaveBar, useDraft } from "./ui";

const groups = [...new Set(textFields.map((f) => f.group))];

export function TextsEditor({ initial }: { initial: Record<string, string> }) {
  const draft = useDraft(initial, saveTexts);
  const [group, setGroup] = useState(groups[0]);
  const set = (key: string, value: string) =>
    draft.set((t) => ({ ...t, [key]: value }));

  return (
    <>
      <div className="sticky top-14 z-20 -mx-4 bg-cream-100/95 px-4 py-2.5 backdrop-blur">
        <Chips
          options={groups}
          value={group}
          onChange={setGroup}
          label="Sayfa"
        />
      </div>

      <div className={`${cardCls} mt-3 space-y-5 p-4`}>
        {textFields
          .filter((f) => f.group === group)
          .map((f) => {
            const value = draft.value[f.key] ?? "";
            const rows = f.list ? Math.max(3, value.split("\n").length + 1) : 3;
            return (
              <Field
                key={f.key}
                label={f.label}
                hint={
                  <>
                    {f.accent &&
                      "Bir kelimeyi *yıldız* arasına alırsanız el yazısıyla görünür. "}
                    {f.list && "Her satıra bir madde yazın. "}
                    {f.year && "{yıl} yazdığınız yere karşılanan yıl gelir. "}
                    {value !== f.value && (
                      <button
                        type="button"
                        className="font-semibold text-forest-800 underline underline-offset-2"
                        onClick={() => set(f.key, f.value)}
                      >
                        İlk hâline döndür
                      </button>
                    )}
                  </>
                }
              >
                {f.multiline ? (
                  <textarea
                    rows={rows}
                    className={inputCls}
                    value={value}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : (
                  <input
                    className={inputCls}
                    value={value}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
              </Field>
            );
          })}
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
