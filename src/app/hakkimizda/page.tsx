import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Bambaşka Waffle 2019'da Karabük'te kuruldu. Özgün reçeteler, Belçika çikolatası ve samimi bir atmosferle tatlı bir yolculuk.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-forest-900 text-cream-100">
        <div className="hero-zoom absolute inset-0">
          <Image
            src="/images/hero/about.webp"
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
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 lg:pb-24">
          <h1 className="rise max-w-3xl text-balance font-display text-5xl leading-[1] tracking-tight sm:text-6xl lg:text-7xl [--d:80ms]">
            Waffle dünyasında <em className="italic text-gold-300">yeni</em> bir
            deneyim.
          </h1>
        </div>
      </section>

      {/* ───────────── Story ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading title="Kaliteyi lezzetle buluşturan bir yolculuk." />
            <p className="mt-8 font-display text-7xl leading-none lining-nums text-gold-500 sm:text-8xl">
              {site.foundedYear}
            </p>
            <p className="mt-3 text-sm font-semibold text-ink-500">
              Karabük&rsquo;te yola çıktığımız yıl
            </p>
          </div>
          <div className="max-w-[65ch] space-y-6 text-pretty text-lg leading-relaxed text-ink-700">
            <p>
              Bambaşka Waffle, kaliteyi lezzetle buluşturduğu yola{" "}
              {site.foundedYear} yılında çıktı ve o günden bugüne müşteri
              memnuniyeti ve yenilikçilik anlayışıyla tatlı bir yolculuğa imza
              attı. Karabük&rsquo;te sektördeki açığı fark ederek, kendi özgün
              reçeteleriyle tasarladığı menüsüyle lezzet dünyasında fark
              yaratıyor.
            </p>
            <p>
              Bambaşka Waffle yalnızca waffle değil, mutluluk da üretiyor.
              Modern ve samimi atmosferiyle misafirlerine eşsiz tatlar sunmakla
              kalmıyor, aynı zamanda keyifli bir deneyim yaşatıyor.
            </p>
            <p>
              Karabük&rsquo;ün ilk geniş ürün yelpazesiyle öne çıkan waffle
              markası olarak, yenilikçi tatlar ve kaliteli hizmet anlayışımızla
              fark yaratmaya devam ediyoruz. Bizimle bu lezzetli yolculuğa
              katılın ve her lokmada mutluluğu keşfedin.
            </p>
          </div>
        </div>
      </section>

      <Marquee dark />

      {/* ───────────── In our own words ───────────── */}
      <section className="bg-cream-200 py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <blockquote>
            <p className="text-balance font-display text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.15] tracking-tight text-forest-800">
              Modern ve samimi ortamlarımızda, sadece waffle değil,{" "}
              <em className="italic text-caramel-500">mutluluk da</em>{" "}
              üretiyoruz. Sizi lezzetli bir deneyime davet ediyoruz.
            </p>
            <footer className="mt-8 text-sm font-semibold text-ink-500">
              Bambaşka Waffle, Karabük
            </footer>
          </blockquote>
          <Reveal
            variant="unveil"
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft"
          >
            <Image
              src="/images/hero/bowl-hands.webp"
              alt="Çikolatalı waffle bowl sunan Bambaşka Waffle çalışanı"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ───────────── Venue ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal
            variant="unveil"
            className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft"
          >
            <Image
              src="/images/mekan/mekan-1.webp"
              alt="Kemerli nişler ve mermer masalarla Bambaşka Waffle"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading
              title="Gelin, bir fincan kahve eşliğinde tanışalım."
              description="Mermer masalar, sıcak ışık ve altın detaylar. Mekânımızı yakından görün ya da hemen menüye göz atın."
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
