/* eslint-disable @next/next/no-img-element */

/**
 * The red velvet hat worn by the logo's heart, and hung on a corner or two, while
 * the New Year look is on. It is mirrored so its opening faces down and to the
 * right: whatever wears it sits below and to the right, tucked under the fur.
 * Each place sets its own size, tilt and the shadow it throws.
 */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/yilbasi/hat.webp"
      alt=""
      width={360}
      height={298}
      decoding="async"
      className={`pointer-events-none absolute h-auto -scale-x-100 select-none ${className}`}
      aria-hidden
    />
  );
}
