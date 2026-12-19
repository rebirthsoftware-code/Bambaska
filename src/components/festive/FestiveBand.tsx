import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { RichTitle } from "@/components/RichTitle";
import Image from "next/image";
import { Garland } from "./Garland";
import { Snow } from "./Snow";

/**
 * The home page's New Year greeting: a deep red band under its own garland,
 * with warm lights in the background and the year set large behind the words.
 */
export function FestiveBand({
  title,
  text,
  year,
}: {
  title: string;
  text: string;
  year: number;
}) {
  return (
    <section className="on-night relative isolate overflow-hidden bg-berry-600 pb-24 pt-36 text-cream-50 lg:pb-32 lg:pt-48">
      <div
        className="absolute inset-0 bg-[radial-gradient(90%_120%_at_50%_0%,#b3263f_0%,#8f1d32_55%,#6f1526_100%)]"
        aria-hidden
      />
      <p
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[34vw] leading-none tracking-tight text-white/[0.06] lining-nums lg:text-[22rem]"
        aria-hidden
      >
        {year}
      </p>
      {/* The same out-of-focus lights as the heroes, lifted onto the red. */}
      <Image
        src="/images/yilbasi/bokeh.webp"
        alt=""
        fill
        sizes="100vw"
        className="-scale-x-100 object-cover object-top opacity-80 mix-blend-screen"
      />
      <Snow density={0.7} />
      <Garland className="!top-[-14px] lg:!top-[-22px]" />

      <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-script text-6xl leading-none text-gold-300 sm:text-7xl">
          Mutlu Yıllar
        </p>
        <h2 className="mt-6 text-balance font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          <RichTitle text={title} tone="dark" />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream-50/85 sm:text-lg">
          {text}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/menu">Menüyü Keşfet</Button>
          <Button href="/iletisim" variant="outline-light" arrow={false}>
            Bize Ulaşın
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
