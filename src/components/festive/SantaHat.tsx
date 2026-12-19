/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

/**
 * The red velvet hat of the New Year look. On its own it is only the picture:
 * `CornerHat` and the logo put it on something, on top, with the fur cut along
 * the wearer's curve so the wearer comes out from under it.
 */
export function SantaHat({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <img
      src="/images/yilbasi/hat.webp"
      alt=""
      width={360}
      height={298}
      decoding="async"
      className={`pointer-events-none absolute h-auto select-none ${className}`}
      style={style}
      aria-hidden
    />
  );
}

/**
 * An SVG filter (id "f") that roughens and softens a mask edge so a cut through
 * the hat's fur reads as fur, not as a clean line.
 */
export const furEdge = (frequency: number, reach: number, blur: number) =>
  `<filter id='f' x='-20%' y='-20%' width='140%' height='140%'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='2' seed='4'/><feDisplacementMap in='SourceGraphic' scale='${reach}'/><feGaussianBlur stdDeviation='${blur}'/></filter>`;

/** The frame's corner radius and how far the fur reaches in over the corner, in px. */
const RADIUS = 36;
const COVER = 14;
/** The square the hat is drawn in; the frame's corner sits at (120, 120) inside it. */
const cornerCut = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs>${furEdge(0.22, 6, 0.8)}<mask id='m'><rect width='320' height='320' fill='white'/><g filter='url(#f)'><rect x='${120 + COVER}' y='${120 + COVER}' width='400' height='400' rx='${RADIUS - COVER}' fill='black'/></g></mask></defs><rect width='320' height='320' mask='url(#m)'/></svg>`,
);
const cornerMask = `url("data:image/svg+xml,${cornerCut}") center / 100% 100% no-repeat`;

/**
 * The hat worn on the top-left corner of a rounded frame. Place it as the last
 * child of a `relative` box that has the frame's size and tilt: the hat covers
 * the corner, and the picture comes out from under the fur.
 */
export function CornerHat() {
  return (
    <span
      className="pointer-events-none absolute -left-[120px] -top-[120px] z-10 h-[320px] w-[320px]"
      style={{ WebkitMask: cornerMask, mask: cornerMask }}
      aria-hidden
    >
      <SantaHat className="left-[92px] top-[65px] w-[124px] -rotate-[26deg] drop-shadow-[0_6px_8px_rgb(0_0_0/0.4)] lg:left-[86px] lg:top-[54px] lg:w-[150px]" />
    </span>
  );
}
