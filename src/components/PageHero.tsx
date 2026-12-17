import Image from "next/image";

type Props = {
  title: React.ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  compact?: boolean;
};

export function PageHero({
  title,
  description,
  image,
  imageAlt = "",
  compact = false,
}: Props) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-forest-800 text-cream-100 ${
        compact
          ? "pb-14 pt-32 lg:pb-20 lg:pt-44"
          : "pb-20 pt-36 lg:pb-28 lg:pt-52"
      }`}
    >
      {image && (
        <>
          <div className="hero-zoom absolute inset-0">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-55"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/60 to-forest-900/20"
            aria-hidden
          />
        </>
      )}
      {!image && (
        <div className="waffle-grid absolute inset-0 opacity-30" aria-hidden />
      )}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <h1 className="rise max-w-4xl text-balance font-display text-5xl leading-[1] tracking-tight sm:text-6xl lg:text-7xl [--d:80ms]">
          {title}
        </h1>
        {description && (
          <p className="rise mt-6 max-w-2xl text-pretty text-base leading-relaxed text-cream-100/80 sm:text-lg [--d:200ms]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
