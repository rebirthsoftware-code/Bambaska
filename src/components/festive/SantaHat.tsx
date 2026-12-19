/* eslint-disable @next/next/no-img-element */

/** The red velvet hat that sits on the logo's heart, and on a corner or two, while the New Year look is on. */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/yilbasi/hat.webp"
      alt=""
      width={360}
      height={298}
      decoding="async"
      className={`pointer-events-none absolute select-none drop-shadow-[0_2px_3px_rgb(0_0_0/0.35)] ${className}`}
      aria-hidden
    />
  );
}
