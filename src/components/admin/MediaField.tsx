"use client";

import { useId, useRef, useState } from "react";
import { LinkIcon, UploadIcon } from "@/components/icons";
import { toMediaLink } from "@/content/media";
import { ghostBtn, inputCls } from "./ui";
import { uploadMedia } from "./upload";

type Props = {
  kind: "image" | "video";
  value: string;
  onChange: (url: string) => void;
  /** owner/name of the site's repository; pasted GitHub links must point into it. */
  repo: string;
  fallback?: string;
  /** Tailwind aspect class for the preview. */
  aspect?: string;
  uploadLabel?: string;
};

/** Preview plus the two ways of replacing a picture or video: upload, or a link into the repository. */
export function MediaField({
  kind,
  value,
  onChange,
  repo,
  fallback,
  aspect = "aspect-[16/10]",
  uploadLabel,
}: Props) {
  const input = useRef<HTMLInputElement>(null);
  const linkId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [link, setLink] = useState<string | null>(null);

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadMedia(file, kind));
      setLink(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yüklenemedi.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  const applyLink = () => {
    const url = toMediaLink(link ?? "", repo);
    if (!url) {
      setError(
        "Bağlantı bu sitenin GitHub deposundaki bir dosyayı göstermeli.",
      );
      return;
    }
    setError("");
    setLink(null);
    onChange(url);
  };

  return (
    <div>
      <div
        className={`relative overflow-hidden rounded-xl bg-cream-200 ${aspect}`}
      >
        {value ? (
          kind === "video" ? (
            <video
              key={value}
              src={value}
              muted
              playsInline
              controls
              preload="metadata"
              className="h-full w-full object-contain"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- a preview of exactly what is stored
            <img
              key={value}
              src={value}
              alt=""
              className="h-full w-full object-cover"
            />
          )
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-sm text-ink-500">
            {kind === "video" ? "Video yok" : "Görsel yok"}
          </span>
        )}
        {busy && (
          <span className="absolute inset-0 flex items-center justify-center bg-forest-900/60 text-sm font-semibold text-cream-100">
            Yükleniyor…
          </span>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2">
        <input
          ref={input}
          type="file"
          accept={kind === "video" ? "video/mp4,video/webm" : "image/*"}
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => pick(e.target.files?.[0])}
        />
        <button
          type="button"
          className={ghostBtn}
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <UploadIcon className="h-4 w-4" />
          {uploadLabel ??
            (kind === "video"
              ? "Video yükle"
              : value
                ? "Fotoğrafı değiştir"
                : "Fotoğraf yükle")}
        </button>
        <button
          type="button"
          className={ghostBtn}
          aria-expanded={link !== null}
          aria-controls={linkId}
          onClick={() => {
            setError("");
            setLink(link === null ? "" : null);
          }}
        >
          <LinkIcon className="h-4 w-4" />
          Bağlantı
        </button>
        {fallback && value !== fallback && (
          <button
            type="button"
            className={ghostBtn}
            onClick={() => onChange(fallback)}
          >
            Varsayılan
          </button>
        )}
      </div>

      {link !== null && (
        <div id={linkId} className="mt-2.5">
          <div className="flex gap-2">
            <input
              type="url"
              inputMode="url"
              autoFocus
              className={inputCls}
              placeholder="https://github.com/…/blob/main/…"
              aria-label="Dosya bağlantısı"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                }
              }}
            />
            <button type="button" className={ghostBtn} onClick={applyLink}>
              Uygula
            </button>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-ink-500">
            Depoya eklediğiniz dosyanın GitHub bağlantısını yapıştırın. 4
            MB&rsquo;den büyük videolar için bu yolu kullanın.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-berry-500">
          {error}
        </p>
      )}
    </div>
  );
}
