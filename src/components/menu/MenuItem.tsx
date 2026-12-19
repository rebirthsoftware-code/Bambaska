import { Pic as Image } from "@/components/Pic";
import { formatPrice, type Product } from "@/data/menu";

export function ProductTags({
  product,
  tone = "light",
}: {
  product: Product;
  tone?: "light" | "dark";
}) {
  if (!product.bestseller && !product.tag) return null;
  const cls =
    tone === "dark"
      ? "bg-gold-400 text-forest-900"
      : "menu-tag bg-forest-800 text-gold-300";
  return (
    <span className="flex flex-wrap gap-1.5">
      {product.bestseller && (
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${cls}`}
        >
          En çok satan
        </span>
      )}
      {product.tag && (
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${cls}`}
        >
          {product.tag}
        </span>
      )}
    </span>
  );
}

export function Allergens({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  if (!product.allergens?.length) return null;
  return (
    <p
      className={`text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-600 ${className}`}
    >
      Alerjen: {product.allergens.join(", ")}
    </p>
  );
}

type ItemProps = {
  product: Product;
  onOpen: (p: Product) => void;
  priority?: boolean;
};

/**
 * One menu entry with a photo. A compact row on phones (thumbnail left, the
 * price on the title line) and a card from `sm` up. The title button stretches
 * over the whole entry, so the full surface opens the detail view. The photo
 * clips itself, not the card, so the New Year look can rest snow on the card's
 * top edge.
 */
export function MenuItem({ product, onOpen, priority = false }: ItemProps) {
  return (
    <li className="group relative flex gap-4 border-b border-forest-800/10 py-5 transition-[transform,box-shadow] duration-200 ease-out last:border-b-0 active:scale-[0.99] snow-cap-card sm:flex-col sm:gap-0 sm:rounded-3xl sm:border-b-0 sm:bg-cream-50 sm:py-0 sm:shadow-card sm:ring-1 sm:ring-forest-800/5 sm:hover:-translate-y-1 sm:hover:shadow-soft">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-cream-200 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-b-none sm:rounded-t-3xl">
        <Image
          src={product.image!}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 96px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[19px] leading-snug text-forest-800 sm:text-xl">
            <button
              type="button"
              onClick={() => onOpen(product)}
              className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold-500"
            >
              {product.name}
            </button>
          </h3>
          <p className="menu-price shrink-0 text-[15px] font-bold tabular-nums text-forest-800">
            {formatPrice(product.price)}
          </p>
        </div>
        {product.description && (
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-ink-500 sm:line-clamp-none">
            {product.description}
          </p>
        )}
        {(product.bestseller || product.tag || product.allergens?.length) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-3">
            <ProductTags product={product} />
            <Allergens product={product} />
          </div>
        )}
      </div>
    </li>
  );
}

/** The category's signature item: the same card vocabulary, laid out large. */
export function LeadItem({ product, onOpen, priority = false }: ItemProps) {
  return (
    <article className="snow-cap snow-cap-room group relative mt-8 grid rounded-[2rem] bg-cream-50 shadow-card ring-1 ring-forest-800/5 transition-[transform,box-shadow] duration-200 ease-out active:scale-[0.995] hover:shadow-soft lg:grid-cols-[1.2fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[2rem] bg-cream-200 lg:aspect-auto lg:min-h-[420px] lg:rounded-l-[2rem] lg:rounded-tr-none">
        <Image
          src={product.image!}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
        <ProductTags product={product} />
        <h3 className="mt-4 font-display text-3xl leading-[1.05] text-forest-800 sm:text-4xl lg:text-5xl">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-[2rem] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold-500"
          >
            {product.name}
          </button>
        </h3>
        {product.description && (
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-500 sm:text-base">
            {product.description}
          </p>
        )}
        <Allergens product={product} className="mt-4" />
        <p className="menu-price mt-6 font-display text-3xl lining-nums tabular-nums text-forest-800 sm:text-4xl">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}
