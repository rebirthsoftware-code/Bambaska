import { Accent } from "./Accent";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { Pic } from "./Pic";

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
    <span className="relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline shadow-card ring-2 ring-cream-50">
      <Pic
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

type Props = { texts: Record<string, string>; media: Record<string, string> };

/** One large sentence naming what goes on the plate, with photo chips set into the line. */
export function IngredientStatement({ texts: t, media: m }: Props) {
  return (
    <section className="relative overflow-hidden bg-honey-200 py-24 text-forest-800 lg:py-36">
      <div className="waffle-pockets absolute inset-0" aria-hidden />
      <Logo
        variant="heart"
        className="pointer-events-none absolute -right-16 -top-10 h-80 w-96 rotate-12 text-honey-300/70"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="max-w-6xl text-balance font-display text-[clamp(2.1rem,5.4vw,4.75rem)] leading-[1.14] tracking-tight">
          {t["home.ing.lead"]}{" "}
          <Chip src={m["home.ing.a"]} focus="40% 62%" zoom={3} />{" "}
          <Accent>{t["home.ing.a"]}</Accent>{" "}
          <Chip src={m["home.ing.b"]} focus="55% 52%" zoom={3} />{" "}
          {t["home.ing.b"]}{" "}
          <Chip src={m["home.ing.c"]} focus="50% 40%" zoom={2.2} />{" "}
          {t["home.ing.c"]}
        </p>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
            {t["home.ing.sub"]}
          </p>
          <Button href="/menu#waffle" variant="forest">
            Waffle&rsquo;lara bak
          </Button>
        </div>
      </div>
    </section>
  );
}
