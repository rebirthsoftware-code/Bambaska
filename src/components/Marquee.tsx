export function Marquee({
  words,
  dark = false,
  festive = false,
}: {
  words: string[];
  dark?: boolean;
  /** Holly red, for the New Year look. */
  festive?: boolean;
}) {
  const row = [...words, ...words];
  const script = new Set(["Sen Başkasın", "Mutlu Yıllar"]);
  return (
    <div
      className={`relative overflow-hidden border-y py-5 ${
        festive
          ? "border-berry-700 bg-berry-600 text-cream-50"
          : dark
            ? "border-forest-900 bg-forest-800 text-honey-300"
            : "border-forest-800/10 bg-cream-200 text-forest-800"
      }`}
      aria-hidden
    >
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-xl italic sm:text-2xl"
          >
            {script.has(w) ? <span className="script not-italic">{w}</span> : w}
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${festive ? "bg-gold-300" : "bg-honey-400"}`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
