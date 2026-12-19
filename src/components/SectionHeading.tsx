type Props = {
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * A section's heading and optional lede. No kicker: the heading names the
 * section. In the New Year look a fir sprig is tied on above light headings
 * (`sprig-top` only does something inside that theme).
 */
export function SectionHeading({
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: Props) {
  const dark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} ${
        dark ? "" : "sprig-top"
      } max-w-2xl ${className}`}
    >
      <h2
        className={`text-balance font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem] ${
          dark ? "text-cream-100" : "text-forest-800"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${dark ? "text-cream-100/75" : "text-ink-500"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
