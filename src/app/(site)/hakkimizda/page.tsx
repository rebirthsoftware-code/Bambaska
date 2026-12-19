import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Garland } from "@/components/festive/Garland";
import { Snow } from "@/components/festive/Snow";
import { Marquee } from "@/components/Marquee";
import { Pic as Image } from "@/components/Pic";
import { Reveal } from "@/components/Reveal";
import { RichTitle } from "@/components/RichTitle";
import { SectionHeading } from "@/components/SectionHeading";
import { lines, withYear } from "@/content/text";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Bambaşka Waffle 2019'da Karabük'te kuruldu. Özgün reçeteler, Belçika çikolatası ve samimi bir atmosferle tatlı bir yolculuk.",
};

export default async function AboutPage() {
  const content = await getContent();
  const t = content.texts;
  const m = content.media;
  const site = content.site;
  const { festive, year } = content.season;
  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-forest-900 text-cream-100">
        <div className="hero-zoom absolute inset-0">
          <Image
            src={m["about.hero.image"]}
            alt="Bambaşka Waffle mekânının camında altın BW logosu"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/45 to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-forest-900/75 to-transparent"
          aria-hidden
        />
        {festive && (
          <>
            <Snow />
            <Garland />
          </>
        )}
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 lg:pb-24">
          <h1 className="rise max-w-3xl text-balance font-display text-5xl leading-[1] tracking-tight sm:text-6xl lg:text-7xl [--d:80ms]">
            <RichTitle text={t["about.hero.title"]} tone="dark" />
          </h1>
        </div>
      </section>

      {/* ───────────── Story ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading title={t["about.story.title"]} />
            <p className="mt-8 font-display text-7xl leading-none lining-nums text-gold-500 sm:text-8xl">
              {site.foundedYear}
            </p>
            <p className="mt-3 text-sm font-semibold text-ink-500">
              {t["about.story.caption"]}
            </p>
          </div>
          <div className="max-w-[65ch] space-y-6 text-pretty text-lg leading-relaxed text-ink-700">
            <p>{t["about.p1"]}</p>
            <p>{t["about.p2"]}</p>
            <p>{t["about.p3"]}</p>
          </div>
        </div>
      </section>

      {festive ? (
        <Marquee festive words={lines(withYear(t["festive.marquee"], year))} />
      ) : (
        <Marquee dark words={lines(t["home.marquee"])} />
      )}

      {/* ───────────── In our own words ───────────── */}
      <section className="bg-cream-200 py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <blockquote>
            <p className="text-balance font-display text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.15] tracking-tight text-forest-800">
              <RichTitle text={t["about.quote"]} />
            </p>
            <footer className="mt-8 text-sm font-semibold text-ink-500">
              {t["about.quote.by"]}
            </footer>
          </blockquote>
          <Reveal variant="unveil" className="snow-cap">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src={m["about.quote.image"]}
                alt="Çikolatalı waffle bowl sunan Bambaşka Waffle çalışanı"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Venue ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="unveil" className="snow-cap">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src={m["about.venue.image"]}
                alt="Kemerli nişler ve mermer masalarla Bambaşka Waffle"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              title={t["about.venue.title"]}
              description={t["about.venue.desc"]}
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/konseptimiz" variant="forest">
                Konseptimiz
              </Button>
              <Button href="/menu" variant="outline">
                Menü
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
