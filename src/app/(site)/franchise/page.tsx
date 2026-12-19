import type { Metadata } from "next";
import { FranchiseForm } from "@/components/FranchiseForm";
import { PageHero } from "@/components/PageHero";
import { Pic as Image } from "@/components/Pic";
import { Reveal } from "@/components/Reveal";
import { RichTitle } from "@/components/RichTitle";
import { pairs } from "@/content/text";
import { getContent, resolveSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Franchise Başvurusu",
  description:
    "Kendi şehrinde bir Bambaşka Waffle açmak ister misin? Franchise başvuru formunu doldur, seninle iletişime geçelim.",
};

export default async function FranchisePage() {
  const content = await getContent();
  const t = content.texts;
  const m = content.media;
  const site = resolveSite(content.site);
  const facts = pairs(t["franchise.why.items"]);
  return (
    <>
      <PageHero
        title={<RichTitle text={t["franchise.hero.title"]} />}
        description={t["franchise.hero.desc"]}
        image={m["franchise.hero.image"]}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="sprig-top font-display text-3xl text-forest-800 sm:text-4xl">
                {t["franchise.why.title"]}
              </h2>
            </Reveal>
            <dl className="mt-8 divide-y divide-forest-800/15 border-y border-forest-800/15">
              {facts.map((f) => (
                <div key={f.term} className="py-5">
                  <dt className="font-display text-xl text-forest-800">
                    {f.term}
                  </dt>
                  <dd className="mt-1.5 text-pretty text-[15px] leading-relaxed text-ink-500">
                    {f.text}
                  </dd>
                </div>
              ))}
            </dl>
            <Reveal delay={300} className="snow-cap mt-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={m["franchise.side.image"]}
                  alt="Bambaşka Waffle mekân konsepti"
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal
              delay={350}
              className="mt-8 rounded-2xl bg-cream-200 p-5 text-sm text-ink-700"
            >
              Sorularınız için doğrudan arayabilirsiniz:{" "}
              <a href={site.phoneHref} className="font-bold text-forest-800">
                {site.phone}
              </a>
            </Reveal>
          </div>

          <Reveal delay={120} className="snow-cap">
            <FranchiseForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
