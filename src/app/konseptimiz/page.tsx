import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { Logo } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Konseptimiz",
  description:
    "Bambaşka Waffle'ın sıcak, modern ve samimi mekân konsepti ve mekân görselleri.",
};

const gallery = [
  {
    src: "/images/mekan/mekan-1.webp",
    alt: "Kemerli nişler ve mermer masalar",
  },
  {
    src: "/images/mekan/mekan-2.webp",
    alt: "Pembe duvarlar ve altın detaylar",
  },
  { src: "/images/mekan/mekan-3.webp", alt: "BW logolu oturma alanı" },
  { src: "/images/mekan/mekan-4.webp", alt: "Tatlı vitrini ve servis bankosu" },
];

/** What a visitor can see in the room; no claims beyond the photographs. */
const details = [
  {
    term: "Işık",
    text: "Sıcak tonlu aydınlatma ve içten ışıklı kemerli nişler.",
  },
  {
    term: "Malzeme",
    text: "Mermer masa yüzeyleri, altın metal detaylar, ahşap sandalyeler.",
  },
  {
    term: "Renk",
    text: "Orman yeşili ve altın; krem ve pudra pembesiyle dengeli.",
  },
  { term: "Vitrin", text: "Girişte tatlı vitrini ve açık servis bankosu." },
];

export default function ConceptPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Sıcak, modern, <em className="italic text-gold-300">samimi</em>.
          </>
        }
        description="Bambaşka Waffle'ın rahat ve sıcak atmosferinde hem çalışabilir hem de taze waffle'larımızı deneyimleyebilirsiniz."
        image="/images/mekan/mekan-2.webp"
        imageAlt="Bambaşka Waffle mekân içi"
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
          <div className="relative">
            <Reveal
              variant="unveil"
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft"
            >
              <Image
                src="/images/hero/concept.webp"
                alt="Camdaki altın BW logosunun ardından mekân"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl bg-forest-800 px-6 py-4 text-gold-300 shadow-soft">
              <Logo variant="heart" className="h-10 w-12" />
              <span className="font-display text-lg italic">Sen Başkasın</span>
            </div>
          </div>
          <div>
            <SectionHeading
              title="Bir waffle dükkânından fazlası."
              description="Konseptimiz, tabaktaki lezzet kadar mekânın hissini de önemser."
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
            title="Mekân görselleri."
            description="Büyütmek için bir fotoğrafa dokunun."
          />
          <div className="mt-12 lg:mt-14">
            <Gallery images={gallery} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-800 py-24 text-cream-100 lg:py-32">
        <div className="waffle-grid absolute inset-0 opacity-25" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="mx-auto w-full max-w-xs">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-gold-400/20">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/mekan/mekan-3.webp"
              >
                <source src="/video/mekan.mp4" type="video/mp4" />
                Tarayıcınız bu videoyu desteklemiyor.
              </video>
            </div>
          </div>
          <div>
            <SectionHeading
              tone="dark"
              title={
                <>
                  Bu heyecana <em className="italic text-gold-300">sen de</em>{" "}
                  ortak ol.
                </>
              }
              description="Kendi şehrinizde bir Bambaşka Waffle açmak isterseniz başvurunuzu bırakın, sizinle iletişime geçelim."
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
