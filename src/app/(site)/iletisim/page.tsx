import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Snow } from "@/components/festive/Snow";
import { PageHero } from "@/components/PageHero";
import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import { RichTitle } from "@/components/RichTitle";
import { getContent, resolveSite } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    title: "İletişim",
    description: `Bambaşka Waffle iletişim: ${site.address}. Telefon ${site.phone}.`,
  };
}

export default async function ContactPage() {
  const content = await getContent();
  const t = content.texts;
  const site = resolveSite(content.site);
  const { festive } = content.season;
  const rows = [
    {
      icon: MapPinIcon,
      label: "Adres",
      value: site.address,
      href: site.mapsLink,
      external: true,
    },
    {
      icon: PhoneIcon,
      label: "Telefon",
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: MailIcon,
      label: "E-posta",
      value: site.email,
      href: site.emailHref,
    },
    {
      icon: InstagramIcon,
      label: "Instagram",
      value: site.instagramHandle,
      href: site.instagram,
      external: true,
    },
  ];

  return (
    <>
      <PageHero
        title={<RichTitle text={t["contact.hero.title"]} />}
        description={t["contact.hero.desc"]}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <div>
              <h2 className="sprig-top text-balance font-display text-3xl text-forest-800 sm:text-4xl">
                {t["contact.list.title"]}
              </h2>
              <dl className="mt-8 divide-y divide-forest-800/15 border-y border-forest-800/15">
                {rows.map((r) => (
                  <div
                    key={r.label}
                    className="grid grid-cols-[2.75rem_1fr] items-start gap-x-4 py-5"
                  >
                    <span className="festive-berry row-span-2 flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                      <r.icon className="h-5 w-5" />
                    </span>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-caramel-600">
                      {r.label}
                    </dt>
                    <dd className="mt-1 min-w-0 text-[17px] leading-snug text-ink-900">
                      <a
                        href={r.href}
                        target={r.external ? "_blank" : undefined}
                        rel={r.external ? "noreferrer" : undefined}
                        className="[overflow-wrap:anywhere] underline-offset-4 hover:text-forest-800 hover:underline"
                      >
                        {r.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={site.mapsLink} external variant="forest">
                  Yol Tarifi
                </Button>
                <Button href={site.phoneHref} variant="outline" arrow={false}>
                  Hemen Ara
                </Button>
              </div>
            </div>

            <div className="snow-cap flex">
              <div className="w-full overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-forest-800/10">
                <iframe
                  src={site.mapsEmbed}
                  title="Bambaşka Waffle konumu"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block", minHeight: 460 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <div
            className={`relative isolate mt-14 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl p-8 text-cream-100 sm:flex-row sm:items-center sm:p-10 ${
              festive
                ? "on-night bg-[radial-gradient(120%_160%_at_50%_0%,#b3263f_0%,#8f1d32_55%,#6f1526_100%)]"
                : "bg-forest-800"
            }`}
          >
            {festive && (
              <>
                {/* The same lights as the home page's red greeting band. */}
                <div
                  className="absolute inset-0 -z-10 -scale-x-100 bg-[url(/images/yilbasi/bokeh.webp)] bg-cover bg-top opacity-35 mix-blend-screen"
                  aria-hidden
                />
                <Snow density={0.5} />
              </>
            )}
            <div className="relative">
              <h2 className="font-display text-2xl sm:text-3xl">
                {t["contact.cta.title"]}
              </h2>
              <p className="mt-2 text-cream-100/75">{t["contact.cta.desc"]}</p>
            </div>
            <div className="relative">
              <Button href="/franchise">Başvuru Formu</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
