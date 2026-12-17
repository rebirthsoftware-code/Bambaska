import { Pic as Image } from "@/components/Pic";

type Props = {
  title: React.ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  compact?: boolean;
};

/** Light page header on honey with the waffle-pocket texture; the photo sits in a frame. */
export function PageHero({
  title,
  description,
  image,
  imageAlt = "",
  compact = false,
}: Props) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-honey-100 text-forest-800 ${
        compact
          ? "pb-12 pt-28 lg:pb-16 lg:pt-36"
          : "pb-16 pt-32 lg:pb-24 lg:pt-40"
      }`}
    >
      <div
        className="waffle-pockets absolute inset-0 [mask-image:linear-gradient(to_bottom,black_10%,transparent_95%)]"
        aria-hidden
      />
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 ${
          image ? "lg:grid-cols-[1.15fr_1fr] lg:gap-16" : ""
        }`}
      >
        <div>
          <h1 className="rise max-w-3xl text-balance font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl [--d:60ms]">
            {title}
          </h1>
          {description && (
            <p className="rise mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-700 sm:text-lg [--d:180ms]">
              {description}
            </p>
          )}
        </div>
        {image && (
          <div
            className={`rise [--d:260ms] ${compact ? "hidden lg:block" : ""}`}
          >
            <div className="relative aspect-[16/10] rotate-1 overflow-hidden rounded-[2rem] shadow-soft ring-4 ring-cream-50">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
