import Image from "next/image";
import { Garland } from "./Garland";
import { Snow } from "./Snow";

/**
 * The backdrop of the New Year heroes: a night-green room with out-of-focus
 * fairy lights, snow drifting past, and a fir garland under the header.
 */
export function FestiveSky({ snow = 1 }: { snow?: number }) {
  return (
    <>
      {/* On tall phone heroes the photo only covers the top, so the lights keep their size. */}
      <div
        className="absolute inset-x-0 top-0 h-full max-h-[34rem] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:max-h-none lg:[mask-image:none]"
        aria-hidden
      >
        <Image
          src="/images/yilbasi/bokeh.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_0%]"
        />
      </div>
      {/* Keeps the words readable: darker towards the text side and the bottom. */}
      <div
        className="absolute inset-0 bg-[linear-gradient(100deg,rgb(1_29_5/0.9)_0%,rgb(1_29_5/0.68)_48%,rgb(1_29_5/0.3)_100%)] lg:bg-[linear-gradient(100deg,rgb(1_29_5/0.86)_0%,rgb(1_29_5/0.55)_42%,rgb(1_29_5/0.12)_100%)]"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-900/80 to-transparent"
        aria-hidden
      />
      <Snow density={snow} />
      <Garland />
    </>
  );
}
