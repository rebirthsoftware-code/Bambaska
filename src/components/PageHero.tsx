import { FestiveSky } from "@/components/festive/FestiveSky";
import { CornerHat } from "@/components/festive/SantaHat";
import { Marquee } from "@/components/Marquee";
import { Pic as Image } from "@/components/Pic";
import { lines, withYear } from "@/content/text";
import { getContent } from "@/lib/content";

type Props = {
  title: React.ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  compact?: boolean;
};

/**
 * Page header. Normally light honey with the waffle-pocket texture; while the
 * New Year look is on it becomes a night-green band with fairy lights and snow,
 * closed by the red New Year ribbon. The photo sits in a frame.
 */
export async function PageHero({
  title,
  description,
  image,
  imageAlt = "",
  compact = false,
}: Props) {
  const content = await getContent();
  const { festive, year } = content.season;
  return (
    <>
      <section
        className={`relative isolate overflow-hidden ${
          festive
            ? "on-night bg-forest-900 text-cream-100"
            : "bg-honey-100 text-forest-800"
        } ${compact ? "pb-12 pt-28 lg:pb-16 lg:pt-36" : "pb-16 pt-32 lg:pb-24 lg:pt-40"}`}
      >
        {festive ? (
          <FestiveSky snow={0.8} />
        ) : (
          <div
            className="waffle-pockets absolute inset-0 [mask-image:linear-gradient(to_bottom,black_10%,transparent_95%)]"
            aria-hidden
          />
        )}
        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 ${
            image ? "lg:grid-cols-[1.15fr_1fr] lg:gap-16" : ""
          } ${festive ? "pt-6" : ""}`}
        >
          <div>
            <h1 className="rise max-w-3xl text-balance font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl [--d:60ms]">
              {title}
            </h1>
            {description && (
              <p
                className={`rise mt-6 max-w-xl text-pretty text-base leading-relaxed sm:text-lg [--d:180ms] ${
                  festive ? "text-cream-100/80" : "text-ink-700"
                }`}
              >
                {description}
              </p>
            )}
          </div>
          {image && (
            <div
              className={`rise [--d:260ms] ${compact ? "hidden lg:block" : ""} ${
                festive ? "relative z-20 mt-10 lg:mt-0" : ""
              }`}
            >
              <div className="relative rotate-1">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-soft ring-4 ring-cream-50">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {festive && <CornerHat />}
              </div>
            </div>
          )}
        </div>
      </section>
      {festive && (
        <Marquee
          festive
          words={lines(withYear(content.texts["festive.marquee"], year))}
        />
      )}
    </>
  );
}
