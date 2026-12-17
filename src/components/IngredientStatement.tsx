import Image from "next/image";
import { Button } from "./Button";

function Chip({
  src,
  focus = "50% 50%",
  zoom = 2.6,
}: {
  src: string;
  focus?: string;
  zoom?: number;
}) {
  return (
    <span className="relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline ring-1 ring-gold-400/40">
      <Image
        src={src}
        alt=""
        fill
        sizes="420px"
        className="object-cover"
        style={{
          objectPosition: focus,
          transform: `scale(${zoom})`,
          transformOrigin: focus,
        }}
      />
    </span>
  );
}

/**
 * One large sentence naming what goes on the plate, with photo chips set into
 * the line. Every ingredient named here appears in the menu descriptions.
 */
export function IngredientStatement() {
  return (
    <section className="relative overflow-hidden bg-forest-800 py-24 text-cream-100 lg:py-36">
      <div className="waffle-grid absolute inset-0 opacity-25" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="max-w-6xl text-balance font-display text-[clamp(2.1rem,5.4vw,4.75rem)] leading-[1.14] tracking-tight">
          Üstünde ne mi var?{" "}
          <Chip
            src="/images/menu/belgian-waffle.webp"
            focus="40% 62%"
            zoom={3}
          />{" "}
          <em className="italic text-gold-300">Belçika çikolatası,</em>{" "}
          <Chip
            src="/images/menu/fistik-ruyasi-waffle.webp"
            focus="55% 52%"
            zoom={3}
          />{" "}
          file Antep fıstığı ve{" "}
          <Chip
            src="/images/menu/bambaska-waffle.webp"
            focus="50% 40%"
            zoom={2.2}
          />{" "}
          mevsim meyveleri.
        </p>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-pretty text-base leading-relaxed text-cream-100/75 sm:text-lg">
            Sütlü ve fildişi çikolata, bitter sos, muz, kivi, çilek ve file
            fındık. Hangisini seveceğinize siz karar verin.
          </p>
          <Button href="/menu#waffle">Waffle&rsquo;lara bak</Button>
        </div>
      </div>
    </section>
  );
}
