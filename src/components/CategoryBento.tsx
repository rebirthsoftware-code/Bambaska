import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/menu";
import { ArrowIcon } from "./icons";
import { Reveal } from "./Reveal";

const count = (...ids: string[]) =>
  categories
    .filter((c) => ids.includes(c.id))
    .reduce((n, c) => n + c.items.length, 0);

const tiles = [
  {
    href: "/menu#waffle",
    title: "Waffle",
    count: count("waffle"),
    image: "/images/menu/bambaska-waffle.webp",
    span: "col-span-2 lg:row-span-2",
    ratio: "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full",
    sizes: "(min-width: 1024px) 50vw, 100vw",
    large: true,
  },
  {
    href: "/menu#special",
    title: "Bambaşka Special",
    count: count("special"),
    image: "/images/menu/bambaska-croissant.webp",
    span: "",
    ratio: "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    href: "/menu#klasik",
    title: "Bambaşka Klasik",
    count: count("klasik"),
    image: "/images/menu/brownie.webp",
    span: "",
    ratio: "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    href: "/menu#cheesecake",
    title: "Cheesecake",
    count: count("cheesecake"),
    image: "/images/menu/orman-meyveli-cheesecake.webp",
    span: "",
    ratio: "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
  {
    href: "/menu#soguk-icecekler",
    title: "İçecekler",
    count: count("soguk-icecekler", "sicak-icecekler"),
    image: "/images/menu/cay.webp",
    span: "",
    ratio: "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]",
    sizes: "(min-width: 1024px) 25vw, 50vw",
  },
];

/** Photo tiles for each menu category; every tile links to its section of the menu. */
export function CategoryBento() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {tiles.map((t, i) => (
        <Reveal
          key={t.href}
          as="li"
          variant="unveil"
          delay={i * 70}
          className={t.span}
        >
          <Link
            href={t.href}
            className={`group relative block overflow-hidden rounded-[1.75rem] bg-forest-800 transition-transform duration-200 ease-out active:scale-[0.985] ${t.ratio}`}
          >
            <Image
              src={t.image}
              alt=""
              fill
              sizes={t.sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/45 via-45% to-transparent"
              aria-hidden
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-cream-100 sm:p-5 lg:p-6">
              <span>
                <span
                  className={`block font-display leading-tight ${t.large ? "text-4xl lg:text-6xl" : "text-xl sm:text-2xl lg:text-[1.7rem]"}`}
                >
                  {t.title}
                </span>
                <span className="mt-1.5 block text-xs font-bold uppercase tracking-[0.18em] tabular-nums text-cream-100/75">
                  {t.count} ürün
                </span>
              </span>
              <span
                className={`h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-900 transition-transform duration-300 ease-out group-hover:translate-x-1 ${t.large ? "flex" : "hidden sm:flex"}`}
              >
                <ArrowIcon className="h-4 w-4" />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
