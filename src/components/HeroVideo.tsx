"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

type Props = { src: string; poster: string; label: string; className?: string };

/**
 * A story-format (9:16) video in a frame. It starts muted on its own unless the
 * visitor prefers reduced motion, and can always be paused.
 */
export function HeroVideo({ src, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.play().catch(() => {
        /* autoplay refused: the poster and the play button remain */
      });
    }
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <div
      className={`relative aspect-[9/16] overflow-hidden rounded-[2.25rem] bg-forest-900 shadow-soft ring-[6px] ring-cream-50 sm:ring-8 ${className}`}
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Videoyu durdur" : "Videoyu oynat"}
        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/90 text-forest-800 shadow-card backdrop-blur transition-transform duration-150 ease-out active:scale-[0.94]"
      >
        {playing ? (
          <PauseIcon className="h-4 w-4" />
        ) : (
          <PlayIcon className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
