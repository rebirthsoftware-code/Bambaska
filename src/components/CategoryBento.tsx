import Link from "next/link";
import type { Category } from "@/data/menu";
import { ArrowIcon } from "./icons";
import { Pic } from "./Pic";
import { Reveal } from "./Reveal";

type Tile = { href: string; title: string; count: number; image: string };

/** One tile per food category with a photo, and a single tile for all drinks. */
function buildTiles(menu: Category[]): Tile[] {
  const food = menu.filter((c) => c.kind !== "drinks" && c.image);
  const drinks = menu.filter((c) => c.kind === "drinks");
  // The waffle category leads when it exists; otherwise the first one does.
  food.sort((a, b) => Number(b.id === "waffle") - Number(a.id === "waffle"));
  const tiles = food.map((c) => ({
    href: `/menu#${c.id}`,
    title: c.title,
    count: c.items.length,
    image: c.image!,
  }));
  const drinkImage = drinks.find((c) => c.image)?.image;
  if (drinks.length > 0 && drinkImage) {
    tiles.push({
      href: `/menu#${drinks[0].id}`,
      title: "İçecekler",
      count: drinks.reduce((n, c) => n + c.items.length, 0),
      image: drinkImage,
    });
  }
  return tiles;
}

/** Photo tiles for each menu category; every tile links to its section of the menu. */
export function CategoryBento({ menu }: { menu: Category[] }) {
  const tiles = buildTiles(menu);
  if (tiles.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {tiles.map((t, i) => {
        const large = i === 0;
        return (
          <Reveal
            key={t.href}
            as="li"
            variant="unveil"
            delay={i * 70}
            className={large ? "col-span-2 lg:row-span-2" : ""}
          >
            <Link
              href={t.href}
              className={`group relative block overflow-hidden rounded-[1.75rem] bg-forest-800 transition-transform duration-200 ease-out active:scale-[0.985] ${
                large
                  ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                  : "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]"
              }`}
            >
              <Pic
                src={t.image}
                alt=""
                fill
                sizes={
                  large
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, 50vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/45 via-45% to-transparent"
                aria-hidden
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-cream-100 sm:p-5 lg:p-6">
                <span>
                  <span
                    className={`block font-display leading-tight ${large ? "text-4xl lg:text-6xl" : "text-xl sm:text-2xl lg:text-[1.7rem]"}`}
                  >
                    {t.title}
                  </span>
                  <span className="mt-1.5 block text-xs font-bold uppercase tracking-[0.18em] tabular-nums text-cream-100/75">
                    {t.count} ürün
                  </span>
                </span>
                <span
                  className={`h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-900 transition-transform duration-300 ease-out group-hover:translate-x-1 ${
                    large ? "flex" : "hidden sm:flex"
                  }`}
                >
                  <ArrowIcon className="h-4 w-4" />
                </span>
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
