import { getContent, resolveSite } from "@/lib/content";
import { Footer } from "./Footer";
import { Header } from "./Header";

/**
 * Header, main landmark and footer around every public page. While the New
 * Year look is on, the wrapper carries data-theme="yilbasi"; every seasonal
 * style hangs off that attribute.
 */
export async function SiteChrome({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  /** The page opens on a dark surface, so the header starts in its light-on-dark state. */
  dark?: boolean;
}) {
  const content = await getContent();
  const site = resolveSite(content.site);
  const festive = content.season.festive;
  return (
    <div className="contents" data-theme={festive ? "yilbasi" : undefined}>
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-forest-900"
      >
        İçeriğe geç
      </a>
      <Header site={site} dark={dark || festive} festive={festive} />
      <main id="icerik" className="flex-1">
        {children}
      </main>
      <Footer site={site} festive={festive} />
    </div>
  );
}
