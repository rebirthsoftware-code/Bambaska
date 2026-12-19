import Link from "next/link";
import type { CSSProperties } from "react";
import { SantaHat, furEdge } from "./festive/SantaHat";

type Props = {
  className?: string;
  variant?: "mark" | "heart" | "full";
  label?: string;
  /** Puts the New Year hat on the heart. */
  hat?: boolean;
};

/** Brand logo rendered through a CSS mask so it inherits `currentColor`. */
export function Logo({
  className = "h-10 w-28",
  variant = "mark",
  label = "Bambaşka Waffle",
  hat = false,
}: Props) {
  const file =
    variant === "heart"
      ? "/images/brand/logo-heart.svg"
      : variant === "full"
        ? "/images/brand/logo-full.svg"
        : "/images/brand/logo-mark.svg";
  const style = { ["--logo" as string]: `url(${file})` };
  if (!hat) {
    return (
      <span
        role="img"
        aria-label={label}
        className={`logo-mask ${className}`}
        style={style}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={label}
      className={`relative inline-block [container-type:size] ${className}`}
    >
      <span className="logo-mask block h-full w-full" style={style} />
      <HatOnHeart drawing={DRAWINGS[variant]} />
    </span>
  );
}

/** The heart's outer edge as drawn in logo-mark.svg; the hat's fur is shaped along it. */
const HEART =
  "M123.05 338.07C114.59 338.07 106.84 341.11 101.25 346.61C94.91 352.84 91.57 361.96 91.57 373.02C91.57 381.93 94.89 391.19 101.44 400.54C106.61 407.91 113.78 415.38 122.77 422.71C138.01 435.14 153.47 443.07 153.62 443.14L154.6 443.64L155.58 443.14C155.73 443.06 171.2 435.14 186.43 422.71C195.43 415.38 202.61 407.91 207.77 400.54C214.31 391.19 217.64 381.93 217.64 373.02C217.64 361.98 214.29 352.84 207.95 346.62C202.35 341.11 194.61 338.08 186.14 338.08C178.68 338.08 171.28 340.45 165.28 344.75C160.53 348.17 156.91 352.59 154.61 357.72C152.31 352.57 148.7 348.16 143.94 344.75C137.95 340.45 130.54 338.08 123.08 338.08Z";
/** Top-left corner of the heart in logo-mark.svg. */
const HEART_AT = { x: 91.57, y: 338.07 };

/** Each drawing's viewBox, and how far its heart is shifted from the one in logo-mark.svg. */
const DRAWINGS = {
  mark: { box: [80, 278, 428, 225], shift: [0, 0] },
  heart: { box: [80, 278, 428, 225], shift: [0, 0] },
  full: { box: [0, 0, 595.3, 302], shift: [0.15, -276.57] },
} as const;

/** Room around the drawing for the hat, in drawing units. */
const ROOM = 130;
/** How far the fur reaches down over the heart's edge, in drawing units. */
const COVER = 12;

/**
 * The hat, worn by the heart's left lobe. It lies on top of the logo and
 * covers the top of the lobe; a little further in it is cut away along the
 * heart's own curve (with a rough, furry edge), so the lobe comes out from
 * under the fur the way a head does. Everything is measured in the drawing's
 * own units (--u), so it follows any logo size. Assumes the logo box is at
 * least as wide as the drawing, which holds everywhere the logo is used.
 */
function HatOnHeart({
  drawing,
}: {
  drawing: (typeof DRAWINGS)[keyof typeof DRAWINGS];
}) {
  const [x, y, w, h] = drawing.box;
  const [sx, sy] = drawing.shift;
  const area = { x: x - ROOM, y: y - ROOM, w: w + 2 * ROOM, h: h + 2 * ROOM };
  const frame = `x='${area.x}' y='${area.y}' width='${area.w}' height='${area.h}'`;
  // Visible everywhere except inside the heart, less a band along its edge.
  const cut = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${area.x} ${area.y} ${area.w} ${area.h}'><defs>${furEdge(0.3, 5, 0.5)}<mask id='m'><rect ${frame} fill='white'/><g filter='url(#f)'><path transform='translate(${sx} ${sy})' d='${HEART}' fill='black' stroke='white' stroke-width='${2 * COVER}' stroke-linejoin='round'/></g></mask></defs><rect ${frame} mask='url(#m)'/></svg>`,
  );
  const mask = `url("data:image/svg+xml,${cut}") center / 100% 100% no-repeat`;
  const u = (n: number) => `calc(${n} * var(--u))`;
  return (
    <span
      className="pointer-events-none absolute"
      style={
        {
          "--u": `calc(100cqh / ${h})`,
          left: `calc(50% - ${u(area.w / 2)})`,
          top: `calc(50% - ${u(area.h / 2)})`,
          width: u(area.w),
          height: u(area.h),
          WebkitMask: mask,
          mask,
        } as CSSProperties
      }
      aria-hidden
    >
      <SantaHat
        className="-rotate-[22deg]"
        style={{
          left: u(HEART_AT.x + sx - area.x - 24),
          top: u(HEART_AT.y + sy - area.y - 52),
          width: u(118),
          filter: `drop-shadow(0 ${u(1.5)} ${u(1.5)} rgb(0 0 0 / 0.4))`,
        }}
      />
    </span>
  );
}

export function LogoLink({
  className,
  hat = false,
}: {
  className?: string;
  hat?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="Bambaşka Waffle anasayfa"
    >
      <Logo className={className} hat={hat} />
    </Link>
  );
}
