import Image from "next/image";
import Link from "next/link";
import { Accent } from "@/components/Accent";
import { BoxFeature } from "@/components/BoxFeature";
import { Button } from "@/components/Button";
import { CategoryBento } from "@/components/CategoryBento";
import { HeroVideo } from "@/components/HeroVideo";
import { IngredientStatement } from "@/components/IngredientStatement";
import { InstagramStrip } from "@/components/InstagramStrip";
import { Marquee } from "@/components/Marquee";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SignatureShowcase } from "@/components/SignatureShowcase";
import { Sticker } from "@/components/Sticker";
import {
  ArrowIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import { featuredProducts } from "@/data/menu";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* ───────────── Hero: words and a story-format video, on honey ───────────── */}
      <section className="relative isolate overflow-hidden bg-honey-100 text-forest-800">
        <div
          className="waffle-pockets absolute inset-0 [mask-image:radial-gradient(90%_80%_at_75%_40%,black_20%,transparent_75%)]"
          aria-hidden
        />
        <div
          className="absolute right-[-10%] top-[8%] h-[80%] w-[70%] bg-[radial-gradient(closest-side,rgb(233_178_61/0.55),transparent)] lg:right-[-4%] lg:w-[58%]"
          aria-hidden
        />

        <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-14 lg:pt-28">
          {/* The story video */}
          <div className="relative order-2 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-none">
            <div className="relative lg:ml-auto lg:mr-[8%] lg:w-[min(46svh,400px)]">
              <HeroVideo
                src={site.heroVideo.src}
                poster={site.heroVideo.poster}
                label={site.heroVideo.label}
                className="rise rotate-2 [--d:240ms]"
              />
              <Sticker className="rise absolute -bottom-8 -left-10 h-24 w-24 sm:h-28 sm:w-28 lg:-left-16 lg:h-36 lg:w-36 [--d:520ms]" />
            </div>
          </div>

          {/* The words */}
          <div className="order-1">
            <h1 className="max-w-xl font-display text-[clamp(2.9rem,8vw,5.6rem)] leading-[1] tracking-tight">
              <span className="rise block [--d:80ms]">Her lokmada</span>
              <span className="rise block [--d:200ms]">
                <Accent>bambaşka</Accent> bir
              </span>
              <span className="rise block [--d:320ms]">mutluluk.</span>
            </h1>
            <p className="rise mt-6 max-w-md text-pretty text-base leading-relaxed text-ink-700 sm:text-lg [--d:460ms]">
              Taptaze pişen waffle, Belçika çikolatası ve sıcacık bir atmosfer.{" "}
              {site.foundedYear}&rsquo;dan beri Karabük&rsquo;te.
            </p>
            <div className="rise mt-8 flex flex-wrap items-center gap-3 [--d:580ms]">
              <Button href="/menu" variant="forest">
                Menüyü Keşfet
              </Button>
              <Button href="/menu#waffle" variant="outline" arrow={false}>
                Waffle&rsquo;lar
              </Button>
            </div>

            <div className="rise mt-10 flex flex-col gap-3 border-t border-forest-800/15 pt-6 text-sm text-ink-700 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 [--d:720ms]">
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-forest-800"
              >
                <MapPinIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.addressShort}
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 tabular-nums hover:text-forest-800"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.phone}
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-forest-800"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Marquee dark />

      {/* ───────────── Signature showcase ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            title="Menümüzün yıldızları."
            description="Üzerine gelin, yakından bakın. Her biri kendi reçetemizle hazırlanır."
          />
          <div className="mt-12 lg:mt-14">
            <SignatureShowcase products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* ───────────── Menu by category ───────────── */}
      <section className="bg-cream-200 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title="Menüde ne var?"
              description="Bir kategori seçin, doğrudan o bölüme gidin."
            />
            <Button
              href="/menu"
              variant="outline"
              className="self-start sm:self-auto"
            >
              Tüm Menü
            </Button>
          </div>
          <div className="mt-12 lg:mt-14">
            <CategoryBento />
          </div>
        </div>
      </section>

      <IngredientStatement />

      {/* ───────────── About ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
          <div className="relative">
            <Reveal variant="unveil">
              <Parallax className="relative aspect-[4/5] rounded-[2rem] shadow-soft">
                <Image
                  src="/images/hero/bowl-hands.webp"
                  alt="Bambaşka Waffle çalışanı, çikolatalı waffle bowl sunarken"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-forest-800 px-6 py-5 text-cream-100 shadow-soft lg:-right-8">
              <p className="font-display text-5xl leading-none lining-nums text-gold-300">
                {site.foundedYear}
              </p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.2em] text-cream-100/80">
                &rsquo;dan beri Karabük&rsquo;te
              </p>
            </div>
          </div>

          <div>
            <SectionHeading title="Yalnızca waffle değil, mutluluk da üretiyoruz." />
            <div className="mt-6 max-w-xl space-y-5 text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
              <p>
                Bambaşka Waffle, kaliteyi lezzetle buluşturduğu yola{" "}
                {site.foundedYear} yılında Karabük&rsquo;te çıktı. Sektördeki
                açığı fark edip kendi özgün reçeteleriyle tasarladığı menüsüyle,
                şehrin ilk geniş ürün yelpazesine sahip waffle markası oldu.
              </p>
              <p>
                Modern ve samimi atmosferiyle misafirlerine yalnızca eşsiz
                tatlar sunmakla kalmıyor, keyifli bir deneyim de yaşatıyor.
              </p>
            </div>
            <div className="mt-9">
              <Button href="/hakkimizda" variant="forest">
                Hikâyemiz
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BoxFeature />

      {/* ───────────── Venue ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title="Sıcak, modern ve samimi bir mekân."
              description="Mermer masalar, altın detaylar ve yumuşak ışık. İster bir fincan kahveyle çalışın, ister arkadaşlarınızla tatlı bir mola verin."
            />
            <Button
              href="/konseptimiz"
              variant="outline"
              className="self-start sm:self-auto"
            >
              Mekânı Keşfet
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:px-8 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-10">
          {[1, 2, 3, 4].map((n, i) => (
            <Reveal
              key={n}
              variant="unveil"
              delay={i * 80}
              className={`relative aspect-[3/4] w-[72vw] shrink-0 overflow-hidden rounded-3xl shadow-card sm:w-[44vw] lg:w-auto ${
                i % 2 === 1 ? "lg:translate-y-10" : ""
              }`}
            >
              <Image
                src={`/images/mekan/mekan-${n}.webp`}
                alt={`Bambaşka Waffle mekânı ${n}`}
                fill
                sizes="(min-width: 1024px) 24vw, 72vw"
                className="object-cover"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Franchise ───────────── */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/hero/box.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-900/88" aria-hidden />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-24 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-32">
          <div className="max-w-2xl">
            <h2 className="text-balance font-display text-4xl leading-[1.05] text-cream-100 sm:text-5xl lg:text-6xl">
              Bu heyecana <Accent tone="dark">sen de</Accent> ortak ol.
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream-100/80 sm:text-lg">
              Kendi şehrinde bir Bambaşka Waffle açmak ister misin? Başvurunu
              bırak, seninle iletişime geçelim.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/franchise">Başvuru Formu</Button>
            <Button href="/konseptimiz" variant="outline-light" arrow={false}>
              Konsepti İncele
            </Button>
          </div>
        </div>
      </section>

      <InstagramStrip />

      {/* ───────────── Visit ───────────── */}
      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid overflow-hidden rounded-[2rem] bg-forest-800 text-cream-100 lg:grid-cols-[1.1fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
                Karabük&rsquo;te, 100.&nbsp;Yıl&rsquo;da sizi bekliyoruz.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-cream-100/75 sm:text-lg">
                Tatlı bir mola, bir fincan Türk kahvesi ya da arkadaşlarınızla
                paylaşacağınız bir Bambaşka Box için uğrayın.
              </p>
              <dl className="mt-10 divide-y divide-cream-100/15 border-y border-cream-100/15">
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                    Adres
                  </dt>
                  <dd className="text-right text-cream-100/90">
                    <a
                      href={site.mapsLink}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-gold-300"
                    >
                      {site.address}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                    Telefon
                  </dt>
                  <dd className="tabular-nums text-cream-100/90">
                    <a href={site.phoneHref} className="hover:text-gold-300">
                      {site.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href={site.mapsLink} external>
                  Yol Tarifi
                </Button>
                <Link
                  href="/iletisim"
                  className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-cream-100 hover:text-gold-300"
                >
                  İletişim
                  <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[320px] lg:min-h-0">
              <Image
                src="/images/mekan/mekan-3.webp"
                alt="Bambaşka Waffle oturma alanı ve BW tabelası"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
