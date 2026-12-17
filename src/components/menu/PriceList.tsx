import { formatPrice, type Product } from "@/data/menu";

type Props = { items: Product[]; tone?: "light" | "dark"; columns?: 1 | 2 };

/** Classic menu rows: name, dotted leader, price. */
export function PriceList({ items, tone = "light", columns = 1 }: Props) {
  const dark = tone === "dark";
  return (
    <ul className={columns === 2 ? "grid gap-x-12 sm:grid-cols-2" : ""}>
      {items.map((p) => (
        <li key={p.slug} className="flex items-baseline gap-3 py-3">
          <span
            className={`font-display text-lg ${dark ? "text-cream-100" : "text-forest-800"}`}
          >
            {p.name}
          </span>
          <span
            aria-hidden
            className={`min-w-6 flex-1 -translate-y-1 border-b border-dotted ${
              dark ? "border-cream-100/30" : "border-forest-800/30"
            }`}
          />
          <span
            className={`text-[15px] font-bold tabular-nums ${dark ? "text-gold-300" : "text-forest-800"}`}
          >
            {formatPrice(p.price)}
          </span>
        </li>
      ))}
    </ul>
  );
}
