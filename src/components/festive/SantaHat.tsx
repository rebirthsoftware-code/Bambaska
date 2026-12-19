/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

/**
 * The red velvet hat of the New Year look. It is never laid on top of a thing:
 * it goes behind whatever wears it, so the wearer's rounded top tucks into the
 * fur. Each place sets its own size and tilt.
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
