"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Category, Product } from "@/data/menu";
import { Garland } from "./festive/Garland";
import { Snow } from "./festive/Snow";
import { CloseIcon, MapPinIcon, PhoneIcon, SearchIcon } from "./icons";
import { LeadItem, MenuItem } from "./menu/MenuItem";
import { PriceList } from "./menu/PriceList";
import { ProductDialog } from "./menu/ProductDialog";

/** Lower-cases with Turkish rules, then folds diacritics so "cilek" finds "çilek". */
function fold(text: string) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a")
    .trim();
}

const countLabel = (n: number) => `${n} ürün`;

const SM_SPAN: Record<number, string> = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
};
const LG_SPAN: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

function SectionHeader({
  category,
  titleId,
  festive,
}: {
  category: Category;
  titleId?: string;
  festive: boolean;
}) {
  return (
    <header className="flex items-end justify-between gap-6 border-b border-forest-800/15 pb-5">
      <div>
        {festive && (
          // A fir sprig with two baubles, tied on above every category.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/images/yilbasi/sprig.webp"
            alt=""
            width={404}
            height={253}
            loading="lazy"
            decoding="async"
            className="pointer-events-none -ml-3 mb-1 h-[72px] w-auto -scale-x-100 select-none sm:h-[92px]"
            aria-hidden
          />
        )}
        <h2
          id={titleId}
          className="text-balance font-display text-4xl leading-[1.05] text-forest-800 sm:text-5xl"
        >
          {category.title}
        </h2>
        <p className="mt-2 text-sm text-ink-500">{category.subtitle}</p>
      </div>
      <p className="shrink-0 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] tabular-nums text-ink-500">
        {countLabel(category.items.length)}
      </p>
    </header>
  );
}

function FoodSection({
  category,
  searching,
  first,
  festive,
  onOpen,
}: {
  category: Category;
  searching: boolean;
  first: boolean;
  festive: boolean;
  onOpen: (p: Product) => void;
}) {
  const withPhoto = category.items.filter((p) => p.image);
  const withoutPhoto = category.items.filter((p) => !p.image);
  const lead = searching ? undefined : withPhoto.find((p) => p.lead);
  const rest = withPhoto.filter((p) => p !== lead);

  // Items without a photo are a typographic list. When the last card row has
  // open cells, the list takes them so no row ends ragged.
  const smSpan = rest.length % 2 === 0 ? 2 : 1;
  const lgSpan = rest.length % 3 === 0 ? 3 : 3 - (rest.length % 3);
  const extrasInGrid = withoutPhoto.length > 0 && rest.length > 0 && lgSpan < 3;

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-40"
    >
      <SectionHeader
        category={category}
        titleId={`${category.id}-title`}
        festive={festive}
      />
      {lead && <LeadItem product={lead} onOpen={onOpen} priority={first} />}
      {rest.length > 0 && (
        <ul className="mt-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {rest.map((p) => (
            <MenuItem key={p.slug} product={p} onOpen={onOpen} />
          ))}
          {extrasInGrid && (
            <li
              className={`mt-6 flex flex-col justify-center sm:mt-0 sm:rounded-3xl sm:border sm:border-dashed sm:border-forest-800/25 sm:p-6 ${SM_SPAN[smSpan]} ${LG_SPAN[lgSpan]}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-500">
                Ayrıca menüde
              </p>
              <PriceList items={withoutPhoto} />
            </li>
          )}
        </ul>
      )}
      {withoutPhoto.length > 0 && !extrasInGrid && (
        <div className="mt-6 sm:mt-10">
          {rest.length > 0 && (
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-500">
              Ayrıca menüde
            </p>
          )}
          <PriceList items={withoutPhoto} columns={2} />
        </div>
      )}
    </section>
  );
}

type Props = {
  categories: Category[];
  site: { phone: string; phoneHref: string; mapsLink: string };
  note: { title: string; text: string };
  /** The New Year look: sprigs on the categories, snow on the cards, a lit drinks block. */
  festive?: boolean;
};

export function MenuBrowser({
  categories,
  site,
  note,
  festive = false,
}: Props) {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pillsRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const q = fold(query);
  const searching = q.length > 0;

  const visible = useMemo(
    () =>
      categories
        .map((c) => ({
          ...c,
          items: searching
            ? c.items.filter((p) =>
                fold(`${p.name} ${p.description ?? ""} ${c.title}`).includes(q),
              )
            : c.items,
        }))
        .filter((c) => c.items.length > 0),
    [categories, q, searching],
  );
  const food = visible.filter((c) => c.kind !== "drinks");
  const drinks = visible.filter((c) => c.kind === "drinks");
  const total = visible.reduce((n, c) => n + c.items.length, 0);
  const visibleIds = visible.map((c) => c.id).join(",");

  // Track which category has scrolled past the toolbar. Measured from scroll
  // position (not an observer) so a jump straight to the top or bottom is right.
  useEffect(() => {
    const ids = visibleIds.split(",").filter(Boolean);
    if (ids.length === 0) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = 200;
      let current = ids[0];
      let bestTop = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        // Strictly greater: side-by-side sections share a top, the first one wins.
        if (top !== undefined && top <= line && top > bestTop) {
          bestTop = top;
          current = id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [visibleIds]);

  // Keep the active pill inside the horizontally scrolling strip.
  useEffect(() => {
    const list = pillsRef.current;
    const pill = list?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    if (!list || !pill) return;
    const left = pill.offsetLeft - (list.clientWidth - pill.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const open = (p: Product) => {
    setSelected(p);
    dialogRef.current?.showModal();
  };
  const clear = () => {
    setQuery("");
    setSearchOpen(false);
  };

  return (
    <>
      {/* ───────────── Sticky toolbar: categories + search ───────────── */}
      <div className="sticky top-18 z-30 border-b border-forest-800/10 bg-cream-100/92 backdrop-blur-xl lg:top-20">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-2.5 sm:px-8">
          <nav
            aria-label="Menü kategorileri"
            className={`min-w-0 flex-1 ${searchOpen ? "hidden md:block" : ""}`}
          >
            <ul
              ref={pillsRef}
              className="flex gap-1.5 overflow-x-auto no-scrollbar max-lg:[mask-image:linear-gradient(to_right,black_88%,transparent)]"
            >
              {categories.map((c) => {
                const isActive = active === c.id && !searching;
                const hidden = !visible.some((v) => v.id === c.id);
                return (
                  <li key={c.id} className="shrink-0 last:pr-8 lg:last:pr-0">
                    <a
                      href={`#${c.id}`}
                      data-pill={c.id}
                      aria-current={isActive ? "true" : undefined}
                      aria-disabled={hidden || undefined}
                      tabIndex={hidden ? -1 : undefined}
                      className={`inline-flex min-h-10 items-center rounded-full px-4 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors duration-150 ${
                        isActive
                          ? festive
                            ? "bg-berry-600 text-cream-50"
                            : "bg-forest-800 text-gold-300"
                          : hidden
                            ? "pointer-events-none text-ink-500/40"
                            : "text-ink-500 hover:bg-cream-200 hover:text-forest-800"
                      }`}
                    >
                      {c.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            role="search"
            className={`${searchOpen ? "flex flex-1" : "hidden"} items-center md:flex md:w-64 md:flex-none`}
          >
            <label className="relative block w-full">
              <span className="sr-only">Menüde ara</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") clear();
                }}
                placeholder="Menüde ara"
                enterKeyHint="search"
                autoComplete="off"
                className="h-10 w-full rounded-full border border-forest-800/15 bg-cream-50 pl-10 pr-10 text-[15px] text-ink-900 outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-500/70 focus:border-forest-800 focus:ring-4 focus:ring-forest-800/10 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Aramayı temizle"
                  className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:text-forest-800"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              if (searchOpen) {
                clear();
              } else {
                setSearchOpen(true);
                requestAnimationFrame(() => inputRef.current?.focus());
              }
            }}
            aria-label={searchOpen ? "Aramayı kapat" : "Menüde ara"}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest-800/15 text-forest-800 transition-transform duration-150 ease-out active:scale-[0.94] md:hidden"
          >
            {searchOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <SearchIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* ───────────── Search summary / empty state ───────────── */}
      <div
        className="mx-auto max-w-7xl px-5 sm:px-8"
        role="status"
        aria-live="polite"
      >
        {searching && total > 0 && (
          <p className="pt-8 text-sm text-ink-500">
            <span className="font-semibold text-forest-800">
              &ldquo;{query.trim()}&rdquo;
            </span>{" "}
            için <span className="tabular-nums">{total}</span> sonuç
          </p>
        )}
        {searching && total === 0 && (
          <div className="mx-auto max-w-md py-24 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream-200 text-forest-800">
              <SearchIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-display text-3xl text-forest-800">
              &ldquo;{query.trim()}&rdquo; menüde yok
            </h2>
            <p className="mt-3 text-ink-500">
              Yazımı kontrol edin ya da farklı bir kelime deneyin: waffle,
              çikolata, cheesecake, kahve.
            </p>
            <button
              type="button"
              onClick={clear}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-forest-800 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-gold-300 transition-[background-color,transform] duration-150 ease-out hover:bg-forest-700 active:scale-[0.97]"
            >
              Tüm menüyü göster
            </button>
          </div>
        )}
      </div>

      {/* ───────────── Food ───────────── */}
      {food.length > 0 && (
        <div
          className={`mx-auto max-w-7xl space-y-20 px-5 pb-20 sm:px-8 lg:space-y-28 lg:pb-28 ${searching ? "pt-8" : "pt-14 lg:pt-20"}`}
        >
          {food.map((c, i) => (
            <FoodSection
              key={c.id}
              category={c}
              searching={searching}
              first={i === 0}
              festive={festive}
              onOpen={open}
            />
          ))}
        </div>
      )}

      {/* ───────────── Drinks: a typographic price list ───────────── */}
      {drinks.length > 0 && (
        <div
          className={`relative isolate overflow-hidden text-cream-100 ${
            festive ? "on-night bg-forest-900" : "bg-forest-800"
          }`}
        >
          {festive ? (
            <>
              {/* The same warm, out-of-focus lights as the heroes. */}
              <div
                className="absolute inset-0 bg-[url(/images/yilbasi/bokeh.webp)] bg-cover bg-[position:20%_0%] opacity-70"
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(1_29_5/0.45),rgb(1_29_5/0.86)_55%,rgb(1_29_5/0.94))]"
                aria-hidden
              />
              <Snow density={0.6} />
              <Garland className="!top-[-14px] lg:!top-[-22px]" />
            </>
          ) : (
            <div
              className="waffle-grid absolute inset-0 opacity-25"
              aria-hidden
            />
          )}
          <div
            className={`relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 ${
              festive ? "pb-20 pt-32 lg:pb-28 lg:pt-44" : "py-20 lg:py-28"
            } ${drinks.length > 1 ? "md:grid-cols-2 md:gap-20" : ""}`}
          >
            {drinks.map((c) => (
              <section key={c.id} id={c.id} className="scroll-mt-40">
                <header className="flex items-end justify-between gap-6 border-b border-cream-100/20 pb-5">
                  <div>
                    <h2 className="text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
                      {c.title}
                    </h2>
                    <p className="mt-2 text-sm text-cream-100/70">
                      {c.subtitle}
                    </p>
                  </div>
                  <p className="shrink-0 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] tabular-nums text-cream-100/70">
                    {countLabel(c.items.length)}
                  </p>
                </header>
                <div className="mt-3">
                  <PriceList items={c.items} tone="dark" />
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* ───────────── Notes ───────────── */}
      <aside className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl text-forest-800 sm:text-3xl">
              {note.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
              {note.text}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full border border-forest-800/25 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-forest-800 transition-[background-color,color,transform] duration-150 ease-out hover:bg-forest-800 hover:text-cream-100 active:scale-[0.97]"
            >
              <PhoneIcon className="h-4 w-4" />
              <span className="tabular-nums">{site.phone}</span>
            </a>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-forest-800 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold-300 transition-[background-color,transform] duration-150 ease-out hover:bg-forest-700 active:scale-[0.97]"
            >
              <MapPinIcon className="h-4 w-4" />
              Yol tarifi
            </a>
          </div>
        </div>
      </aside>

      <ProductDialog dialogRef={dialogRef} product={selected} />
    </>
  );
}
