import type { Metadata } from "next";
import { Marquee } from "@/components/Marquee";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PageHero } from "@/components/PageHero";
import { RichTitle } from "@/components/RichTitle";
import { lines, withYear } from "@/content/text";
import { getContent, resolveSite, visibleMenu } from "@/lib/content";

export const metadata: Metadata = {
  title: "Menü",
  description:
    "Bambaşka Waffle menüsü: özgün waffle çeşitleri, çıtır profiterol, cheesecake, sıcak ve soğuk içecekler.",
};

export default async function MenuPage() {
  const content = await getContent();
  const t = content.texts;
  const site = resolveSite(content.site);
  const { festive, year } = content.season;
  return (
    <>
      <PageHero
        title={<RichTitle text={t["menu.hero.title"]} />}
        description={t["menu.hero.desc"]}
        image={content.media["menu.hero.image"]}
        imageAlt="Bambaşka Waffle menüsünden"
        compact
      />
      {festive && (
        <Marquee festive words={lines(withYear(t["festive.marquee"], year))} />
      )}
      <MenuBrowser
        festive={festive}
        categories={visibleMenu(content.menu)}
        site={{
          phone: site.phone,
          phoneHref: site.phoneHref,
          mapsLink: site.mapsLink,
        }}
        note={{ title: t["menu.note.title"], text: t["menu.note.desc"] }}
      />
    </>
  );
}
