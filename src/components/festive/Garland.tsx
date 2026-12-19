/**
 * A fir garland with warm fairy lights and glass baubles, hung just under the
 * header. The picture tiles sideways, so it spans any screen width.
 */
export function Garland({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-11 z-10 h-[76px] bg-[url(/images/yilbasi/garland.webp)] bg-[length:auto_100%] bg-[position:center_top] bg-repeat-x sm:h-[96px] lg:top-12 lg:h-[128px] ${className}`}
      aria-hidden
    />
  );
}
