import type { Metadata } from "next";
import { Accent } from "@/components/Accent";
import Image from "next/image";
import { FranchiseForm } from "@/components/FranchiseForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Franchise Başvurusu",
  description:
    "Kendi şehrinde bir Bambaşka Waffle açmak ister misin? Franchise başvuru formunu doldur, seninle iletişime geçelim.",
};

/** Facts taken from the brand's own story; nothing here promises terms or support. */
const facts = [
  {
    title: "2019'dan beri Karabük'te",
    text: "Kaliteyi lezzetle buluşturma yolculuğu 2019'da başladı.",
  },
  {
    title: "Özgün bir menü",
    text: "Kendi reçeteleriyle tasarlanmış, Karabük'ün ilk geniş ürün yelpazeli waffle menüsü.",
  },
  {
    title: "Tanınan bir mekân dili",
    text: "Orman yeşili, altın detaylar, mermer masalar ve sıcak ışık.",
  },
];

export default function FranchisePage() {
  return (
    <>
      <PageHero
        title={
          <>
            Bu heyecana <Accent>sen de</Accent> ortak ol.
          </>
        }
        description="Formu doldur, ekibimiz seninle iletişime geçsin."
        image="/images/mekan/mekan-1.webp"
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="font-display text-3xl text-forest-800 sm:text-4xl">
                Neden Bambaşka Waffle?
              </h2>
            </Reveal>
            <dl className="mt-8 divide-y divide-forest-800/15 border-y border-forest-800/15">
              {facts.map((f) => (
                <div key={f.title} className="py-5">
                  <dt className="font-display text-xl text-forest-800">
                    {f.title}
                  </dt>
                  <dd className="mt-1.5 text-pretty text-[15px] leading-relaxed text-ink-500">
                    {f.text}
                  </dd>
                </div>
              ))}
            </dl>
            <Reveal
              delay={300}
              className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl shadow-card"
            >
              <Image
                src="/images/hero/concept.webp"
                alt="Bambaşka Waffle mekân konsepti"
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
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

          <Reveal delay={120}>
            <FranchiseForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
