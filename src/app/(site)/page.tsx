import Link from "next/link";
import { BoxFeature } from "@/components/BoxFeature";
import { Button } from "@/components/Button";
import { CategoryBento } from "@/components/CategoryBento";
import { FestiveBand } from "@/components/festive/FestiveBand";
import { FestiveSky } from "@/components/festive/FestiveSky";
import { Garland } from "@/components/festive/Garland";
import { CornerHat } from "@/components/festive/SantaHat";
import { Snow } from "@/components/festive/Snow";
import { HeroVideo } from "@/components/HeroVideo";
import { IngredientStatement } from "@/components/IngredientStatement";
import { InstagramStrip } from "@/components/InstagramStrip";
import { Marquee } from "@/components/Marquee";
import { Parallax } from "@/components/Parallax";
import { Pic } from "@/components/Pic";
import { Reveal } from "@/components/Reveal";
import { RichTitle } from "@/components/RichTitle";
import { SectionHeading } from "@/components/SectionHeading";
import { SignatureShowcase } from "@/components/SignatureShowcase";
import { Sticker } from "@/components/Sticker";
import {
  ArrowIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import { lines, withYear } from "@/content/text";
import { getContent, resolveSite, visibleMenu } from "@/lib/content";

export default async function HomePage() {
  const content = await getContent();
  const t = content.texts;
  const m = content.media;
  const site = resolveSite(content.site);
  const menu = visibleMenu(content.menu);
  const products = menu.flatMap((c) => c.items);
  const featured = products.filter((p) => p.featured);
  const box = products.find((p) => p.slug === "bambaska-box");
  const venue = content.gallery.slice(0, 4);
  // While the New Year look is on, the opening greets the year instead.
  const { festive, year } = content.season;

  return (
    <>
      {/* ───────────── Hero: words and a story-format video, on honey ───────────── */}
      <section
        className={`relative isolate overflow-hidden ${
          festive
            ? "on-night bg-forest-900 text-cream-100"
            : "bg-honey-100 text-forest-800"
        }`}
      >
        {festive ? (
          <FestiveSky />
        ) : (
          <>
            <div
              className="waffle-pockets absolute inset-0 [mask-image:radial-gradient(90%_80%_at_75%_40%,black_20%,transparent_75%)]"
              aria-hidden
            />
            <div
              className="absolute right-[-10%] top-[8%] h-[80%] w-[70%] bg-[radial-gradient(closest-side,rgb(233_178_61/0.55),transparent)] lg:right-[-4%] lg:w-[58%]"
              aria-hidden
            />
          </>
        )}

        <div
          className={`relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-5 pb-10 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-14 ${
            festive ? "pt-32 sm:pt-36" : "pt-24 lg:pt-28"
          }`}
        >
          <div
            className={`relative order-2 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-none ${
              festive ? "mt-12 lg:mt-0" : ""
            }`}
          >
            <div
              className={`relative lg:ml-auto lg:mr-[8%] lg:w-[min(46svh,400px)] ${
                // Above the garland, so the hat on the frame is not hidden by it.
                festive ? "z-20" : ""
              }`}
            >
              <div className="rise relative rotate-2 [--d:240ms]">
                <HeroVideo
                  src={m["hero.video"]}
                  poster={m["hero.poster"]}
                  label="Bambaşka Waffle’dan kısa bir video"
                />
                {festive && <CornerHat />}
              </div>
              <Sticker
                festiveYear={festive ? year : undefined}
                className="rise absolute -bottom-8 -left-10 h-24 w-24 sm:h-28 sm:w-28 lg:-left-16 lg:h-36 lg:w-36 [--d:520ms]"
              />
            </div>
          </div>

          <div className="order-1">
            {festive && (
              <p className="rise mb-5 text-[12px] font-bold uppercase tracking-[0.28em] text-gold-300">
                Mutlu Yıllar · {year}
              </p>
            )}
            <h1 className="rise max-w-xl text-balance font-display text-[clamp(2.9rem,8vw,5.6rem)] leading-[1] tracking-tight [--d:80ms]">
              <RichTitle
                text={festive ? t["festive.hero.title"] : t["home.hero.title"]}
                tone={festive ? "dark" : "light"}
              />
            </h1>
            <p
              className={`rise mt-6 max-w-md text-pretty text-base leading-relaxed sm:text-lg [--d:300ms] ${
                festive ? "text-cream-100/80" : "text-ink-700"
              }`}
            >
              {festive ? t["festive.hero.lede"] : t["home.hero.lede"]}
            </p>
            <div className="rise mt-8 flex flex-wrap items-center gap-3 [--d:440ms]">
              <Button href="/menu" variant={festive ? "gold" : "forest"}>
                Menüyü Keşfet
              </Button>
              <Button
                href="/menu#waffle"
                variant={festive ? "outline-light" : "outline"}
                arrow={false}
              >
                Waffle&rsquo;lar
              </Button>
            </div>

            <div
              className={`rise mt-10 flex flex-col gap-3 border-t pt-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 [--d:600ms] ${
                festive
                  ? "border-cream-100/15 text-cream-100/80 [&_a:hover]:text-gold-300"
                  : "border-forest-800/15 text-ink-700 [&_a:hover]:text-forest-800"
              }`}
            >
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5"
              >
                <MapPinIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.addressShort}
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 tabular-nums"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.phone}
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-caramel-500" />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {festive ? (
        <Marquee festive words={lines(withYear(t["festive.marquee"], year))} />
      ) : (
        <Marquee dark words={lines(t["home.marquee"])} />
      )}

      {/* ───────────── Signature showcase ───────────── */}
      {featured.some((p) => p.image) && (
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              title={t["home.showcase.title"]}
              description={t["home.showcase.desc"]}
            />
            <div className="mt-12 lg:mt-14">
              <SignatureShowcase products={featured} />
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Menu by category ───────────── */}
      <section className="bg-cream-200 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title={t["home.bento.title"]}
              description={t["home.bento.desc"]}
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
            <CategoryBento menu={menu} />
          </div>
        </div>
      </section>

      {festive && (
        <FestiveBand
          title={t["festive.band.title"]}
          text={withYear(t["festive.band.desc"], year)}
          year={year}
        />
      )}

      <IngredientStatement texts={t} media={m} />

      {/* ───────────── About ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
          <div className="relative">
            <Reveal variant="unveil" className="snow-cap">
              <Parallax className="relative aspect-[4/5] rounded-[2rem] shadow-soft">
                <Pic
                  src={m["home.about.image"]}
                  alt="Bambaşka Waffle’dan bir kare"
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
            <SectionHeading title={t["home.about.title"]} />
            <div className="mt-6 max-w-xl space-y-5 text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
              <p>{t["home.about.p1"]}</p>
              <p>{t["home.about.p2"]}</p>
            </div>
            <div className="mt-9">
              <Button href="/hakkimizda" variant="forest">
                Hikâyemiz
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BoxFeature texts={t} image={m["home.box.image"]} price={box?.price} />

      {/* ───────────── Venue ───────────── */}
      {venue.length > 0 && (
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                title={t["home.venue.title"]}
                description={t["home.venue.desc"]}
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
            {venue.map((photo, i) => (
              <Reveal
                key={`${photo.src}-${i}`}
                variant="unveil"
                delay={i * 80}
                className={`relative aspect-[3/4] w-[72vw] shrink-0 overflow-hidden rounded-3xl shadow-card sm:w-[44vw] lg:w-auto ${
                  i % 2 === 1 ? "lg:translate-y-10" : ""
                }`}
              >
                <Pic
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, 72vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ───────────── Franchise ───────────── */}
      <section className="relative isolate overflow-hidden">
        <Pic
          src={m["home.franchise.image"]}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-900/88" aria-hidden />
        {festive && (
          <>
            <Snow density={0.6} />
            <Garland className="!top-[-14px] lg:!top-[-22px]" />
          </>
        )}
        <div
          className={`relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between ${
            festive ? "pb-24 pt-36 lg:pb-32 lg:pt-48" : "py-24 lg:py-32"
          }`}
        >
          <div className="max-w-2xl">
            <h2 className="text-balance font-display text-4xl leading-[1.05] text-cream-100 sm:text-5xl lg:text-6xl">
              <RichTitle text={t["home.franchise.title"]} tone="dark" />
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream-100/80 sm:text-lg">
              {t["home.franchise.desc"]}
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

      <InstagramStrip photos={content.instagram} site={site} />

      {/* ───────────── Visit ───────────── */}
      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="snow-cap">
            <div className="grid overflow-hidden rounded-[2rem] bg-forest-800 text-cream-100 lg:grid-cols-[1.1fr_1fr]">
              <div className="p-8 sm:p-12 lg:p-16">
                <h2 className="text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
                  {t["home.visit.title"]}
                </h2>
                <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-cream-100/75 sm:text-lg">
                  {t["home.visit.desc"]}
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
                <Pic
                  src={m["home.visit.image"]}
                  alt="Bambaşka Waffle mekânı"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
