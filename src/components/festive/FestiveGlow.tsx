import { Garland } from "./Garland";
import { Snow } from "./Snow";

/**
 * Dresses a dark block for the New Year: warm out-of-focus lights, drifting
 * snow and, unless turned off, a fir garland along its top edge. The block
 * needs `relative isolate overflow-hidden` and room at the top for the garland.
 */
export function FestiveGlow({
  garland = true,
  snow = 0.6,
}: {
  garland?: boolean;
  snow?: number;
}) {
  return (
    <>
      <div
        className="absolute inset-0 bg-[url(/images/yilbasi/bokeh.webp)] bg-cover bg-[position:20%_0%] opacity-70"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(1_29_5/0.45),rgb(1_29_5/0.86)_55%,rgb(1_29_5/0.94))]"
        aria-hidden
      />
      <Snow density={snow} />
      {garland && <Garland className="!top-[-14px] lg:!top-[-22px]" />}
    </>
  );
}
