"use client";

import { useRef, useState } from "react";
import { saveMedia, type MediaBundle } from "@/app/admin/actions";
import { PlusIcon, TrashIcon } from "@/components/icons";
import { mediaSlots, type Photo } from "@/content/schema";
import { MediaField } from "./MediaField";
import {
  cardCls,
  Chips,
  ghostBtn,
  iconBtn,
  inputCls,
  SaveBar,
  useDraft,
} from "./ui";
import { uploadMedia } from "./upload";

const GALLERY = "Mekân galerisi";
const INSTAGRAM = "Instagram şeridi";
const groups = [...new Set(mediaSlots.map((s) => s.group)), GALLERY, INSTAGRAM];

export function MediaEditor({
  initial,
  repo,
}: {
  initial: MediaBundle;
  repo: string;
}) {
  const draft = useDraft(initial, saveMedia);
  const [group, setGroup] = useState(groups[0]);

  return (
    <>
      <div className="sticky top-14 z-20 -mx-4 bg-cream-100/95 px-4 py-2.5 backdrop-blur">
        <Chips
          options={groups}
          value={group}
          onChange={setGroup}
          label="Bölüm"
        />
      </div>

      {group === GALLERY ? (
        <PhotoList
          hint="Konseptimiz sayfasındaki galeri. İlk dört fotoğraf anasayfada da görünür."
          photos={draft.value.gallery}
          onChange={(gallery) => draft.set((v) => ({ ...v, gallery }))}
        />
      ) : group === INSTAGRAM ? (
        <PhotoList
          hint="Anasayfanın altındaki Instagram şeridi. Altı kare en iyi görünümü verir."
          photos={draft.value.instagram}
          onChange={(instagram) => draft.set((v) => ({ ...v, instagram }))}
        />
      ) : (
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {mediaSlots
            .filter((s) => s.group === group)
            .map((slot) => (
              <div key={slot.key} className={`${cardCls} p-4`}>
                <h2 className="text-[15px] font-semibold text-ink-900">
                  {slot.label}
                </h2>
                {slot.hint && (
                  <p className="mt-0.5 text-[13px] leading-snug text-ink-500">
                    {slot.hint}
                  </p>
                )}
                <div className="mt-3">
                  <MediaField
                    kind={slot.kind}
                    repo={repo}
                    aspect={
                      slot.kind === "video" ? "aspect-[9/12]" : "aspect-[16/10]"
                    }
                    value={draft.value.media[slot.key] ?? slot.value}
                    fallback={slot.value}
                    onChange={(url) =>
                      draft.set((v) => ({
                        ...v,
                        media: { ...v.media, [slot.key]: url },
                      }))
                    }
                  />
                </div>
              </div>
            ))}
        </div>
      )}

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

function PhotoList({
  photos,
  onChange,
  hint,
}: {
  photos: Photo[];
  onChange: (next: Photo[]) => void;
  hint: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    const added: Photo[] = [];
    try {
      for (const file of Array.from(files).slice(0, 12))
        added.push({ src: await uploadMedia(file, "image"), alt: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yüklenemedi.");
    } finally {
      if (added.length) onChange([...photos, ...added]);
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };
  const swap = (from: number, to: number) => {
    const next = [...photos];
    next.splice(to, 0, next.splice(from, 1)[0]);
    onChange(next);
  };

  return (
    <div className="mt-3">
      <p className="px-1 text-[13px] leading-snug text-ink-500">{hint}</p>
      <ul className="mt-3 space-y-3">
        {photos.map((photo, i) => (
          <li key={`${photo.src}-${i}`} className={`${cardCls} flex gap-3 p-3`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a preview of exactly what is stored */}
            <img
              src={photo.src}
              alt=""
              loading="lazy"
              className="h-24 w-24 shrink-0 rounded-xl bg-cream-200 object-cover"
            />
            <div className="min-w-0 flex-1">
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-ink-700">
                  Açıklama
                </span>
                <input
                  className={inputCls}
                  value={photo.alt}
                  placeholder="Fotoğrafta ne var?"
                  onChange={(e) =>
                    onChange(
                      photos.map((p, j) =>
                        j === i ? { ...p, alt: e.target.value } : p,
                      ),
                    )
                  }
                />
              </label>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  className={iconBtn}
                  aria-label="Yukarı taşı"
                  disabled={i === 0}
                  onClick={() => swap(i, i - 1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className={iconBtn}
                  aria-label="Aşağı taşı"
                  disabled={i === photos.length - 1}
                  onClick={() => swap(i, i + 1)}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className={`${iconBtn} ml-auto !border-berry-500/30 !text-berry-500`}
                  aria-label="Fotoğrafı kaldır"
                  onClick={() => onChange(photos.filter((_, j) => j !== i))}
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => add(e.target.files)}
      />
      <button
        type="button"
        className={`${ghostBtn} mt-3 w-full`}
        disabled={busy || photos.length >= 24}
        onClick={() => input.current?.click()}
      >
        <PlusIcon className="h-4 w-4" />
        {busy ? "Yükleniyor…" : "Fotoğraf ekle"}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-berry-500">
          {error}
        </p>
      )}
    </div>
  );
}
