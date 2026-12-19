import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { FestiveGlow } from "@/components/festive/FestiveGlow";
import { CornerHat } from "@/components/festive/SantaHat";
import { Gallery } from "@/components/Gallery";
import { Logo } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { Pic as Image } from "@/components/Pic";
import { Reveal } from "@/components/Reveal";
import { RichTitle } from "@/components/RichTitle";
import { SectionHeading } from "@/components/SectionHeading";
import { pairs } from "@/content/text";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Konseptimiz",
  description:
    "Bambaşka Waffle'ın sıcak, modern ve samimi mekân konsepti ve mekân görselleri.",
};

export default async function ConceptPage() {
  const content = await getContent();
  const t = content.texts;
  const m = content.media;
  const details = pairs(t["concept.details"]);
  const { festive } = content.season;
  return (
    <>
      <PageHero
        title={<RichTitle text={t["concept.hero.title"]} />}
        description={t["concept.hero.desc"]}
        image={m["concept.hero.image"]}
        imageAlt="Bambaşka Waffle mekân içi"
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
          <div className="relative">
            <Reveal variant="unveil" className="snow-cap">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
                <Image
                  src={m["concept.intro.image"]}
                  alt="Camdaki altın BW logosunun ardından mekân"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div
              className={`absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl px-6 py-4 shadow-soft ${
                festive
                  ? "bg-berry-600 text-gold-300"
                  : "bg-forest-800 text-gold-300"
              }`}
            >
              <Logo variant="heart" className="h-10 w-12" hat={festive} />
              {festive ? (
                <span className="font-script text-3xl leading-none">
                  Mutlu Yıllar
                </span>
              ) : (
                <span className="font-display text-lg italic">
                  Sen Başkasın
                </span>
              )}
            </div>
          </div>
          <div>
            <SectionHeading
              title={t["concept.intro.title"]}
              description={t["concept.intro.desc"]}
            />
            <dl className="mt-10 divide-y divide-forest-800/15 border-y border-forest-800/15">
              {details.map((d) => (
                <div
                  key={d.term}
                  className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="font-display text-xl text-forest-800">
                    {d.term}
                  </dt>
                  <dd className="text-pretty text-[15px] leading-relaxed text-ink-500 sm:text-base">
                    {d.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-cream-200 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            title={t["concept.gallery.title"]}
            description={t["concept.gallery.desc"]}
          />
          <div className="mt-12 lg:mt-14">
            <Gallery images={content.gallery} />
          </div>
        </div>
      </section>

      <section
        className={`relative isolate overflow-hidden text-cream-100 ${
          festive
            ? "on-night bg-forest-900 pb-24 pt-36 lg:pb-32 lg:pt-48"
            : "bg-forest-800 py-24 lg:py-32"
        }`}
      >
        {festive ? (
          <FestiveGlow />
        ) : (
          <div
            className="waffle-grid absolute inset-0 opacity-25"
            aria-hidden
          />
        )}
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-gold-400/20">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={m["concept.video.poster"]}
                key={m["concept.video"]}
              >
                <source src={m["concept.video"]} />
                Tarayıcınız bu videoyu desteklemiyor.
              </video>
            </div>
            {festive && <CornerHat />}
          </div>
          <div>
            <SectionHeading
              tone="dark"
              title={<RichTitle text={t["concept.cta.title"]} tone="dark" />}
              description={t["concept.cta.desc"]}
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/franchise">Franchise Başvurusu</Button>
              <Button href="/iletisim" variant="outline-light" arrow={false}>
                İletişim
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
