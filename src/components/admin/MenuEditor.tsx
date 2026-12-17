"use client";

import { useMemo, useState } from "react";
import { saveMenu } from "@/app/admin/actions";
import {
  ChevronIcon,
  CloseIcon,
  EyeOffIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "@/components/icons";
import type { Category, Product } from "@/data/menu";
import { MediaField } from "./MediaField";
import {
  cardCls,
  dangerBtn,
  Field,
  ghostBtn,
  iconBtn,
  inputCls,
  ListInput,
  PriceInput,
  SaveBar,
  Toggle,
  useDraft,
} from "./ui";

/* Rows carry a private key so React can follow them through renames and reordering. */
type DraftProduct = Product & { k: string };
type DraftCategory = Omit<Category, "items"> & {
  k: string;
  items: DraftProduct[];
};

const withKeys = (menu: Category[], prefix = "s"): DraftCategory[] =>
  menu.map((c, ci) => ({
    ...c,
    k: `${prefix}c${ci}`,
    items: c.items.map((p, pi) => ({ ...p, k: `${prefix}c${ci}p${pi}` })),
  }));

/** The same menu without the private keys, as it is stored. */
const strip = (menu: DraftCategory[]): Category[] =>
  JSON.parse(
    JSON.stringify(menu, (key, value) => (key === "k" ? undefined : value)),
  );

/** After a save the server's version replaces the draft; rows keep their keys when the shape is unchanged. */
function rekey(saved: Category[], draft: DraftCategory[]): DraftCategory[] {
  const same =
    saved.length === draft.length &&
    saved.every((c, i) => c.items.length === draft[i].items.length);
  if (!same) return withKeys(saved, `r${Date.now().toString(36)}`);
  return saved.map((c, ci) => ({
    ...c,
    k: draft[ci].k,
    items: c.items.map((p, pi) => ({ ...p, k: draft[ci].items[pi].k })),
  }));
}

const newKey = () =>
  `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const fold = (s: string) => s.toLocaleLowerCase("tr-TR");

function move<T>(list: T[], from: number, to: number) {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function MenuEditor({
  initial,
  repo,
}: {
  initial: Category[];
  repo: string;
}) {
  const [seed] = useState(() => withKeys(initial));
  const draft = useDraft<DraftCategory[]>(seed, async (value) => {
    if (
      value.some((c) => !c.title.trim() || c.items.some((p) => !p.name.trim()))
    )
      return {
        ok: false,
        error: "Adı boş bırakılmış bir ürün ya da kategori var.",
      };
    const result = await saveMenu(strip(value));
    return result.ok
      ? { ...result, value: rekey(result.value, value) }
      : result;
  });
  const menu = draft.value;

  const [query, setQuery] = useState("");
  const [openProduct, setOpenProduct] = useState<string | null>(null);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());
  const [bulk, setBulk] = useState(false);

  const basePrices = useMemo(
    () =>
      new Map(
        draft.base.flatMap((c) => c.items.map((p) => [p.k, p.price] as const)),
      ),
    [draft.base],
  );
  const priceChanged = (p: DraftProduct) =>
    basePrices.has(p.k) && basePrices.get(p.k) !== p.price;
  const changedPrices = menu.reduce(
    (n, c) => n + c.items.filter(priceChanged).length,
    0,
  );

  const patchCategory = (k: string, patch: Partial<DraftCategory>) =>
    draft.set((m) => m.map((c) => (c.k === k ? { ...c, ...patch } : c)));
  const patchItems = (
    k: string,
    fn: (items: DraftProduct[]) => DraftProduct[],
  ) =>
    draft.set((m) =>
      m.map((c) => (c.k === k ? { ...c, items: fn(c.items) } : c)),
    );
  const patchProduct = (ck: string, pk: string, patch: Partial<DraftProduct>) =>
    patchItems(ck, (items) =>
      items.map((p) => (p.k === pk ? { ...p, ...patch } : p)),
    );

  const addProduct = (ck: string) => {
    const k = newKey();
    patchItems(ck, (items) => [...items, { k, slug: "", name: "", price: 0 }]);
    setOpenProduct(k);
  };
  const addCategory = () => {
    const k = newKey();
    draft.set((m) => [
      ...m,
      { k, id: "", title: "", subtitle: "", kind: "food", items: [] },
    ]);
    setOpenCategory(k);
  };
  const moveProductTo = (from: string, pk: string, to: string) =>
    draft.set((m) => {
      const product = m
        .find((c) => c.k === from)
        ?.items.find((p) => p.k === pk);
      if (!product) return m;
      return m.map((c) =>
        c.k === from
          ? { ...c, items: c.items.filter((p) => p.k !== pk) }
          : c.k === to
            ? { ...c, items: [...c.items, product] }
            : c,
      );
    });
  const toggleCollapsed = (k: string) =>
    setCollapsed((set) => {
      const next = new Set(set);
      if (!next.delete(k)) next.add(k);
      return next;
    });

  const q = fold(query.trim());
  const shown = q
    ? menu
        .map((c) => ({
          ...c,
          items: c.items.filter((p) => fold(p.name).includes(q)),
        }))
        .filter((c) => c.items.length)
    : menu;

  return (
    <>
      <div className="sticky top-14 z-20 -mx-4 bg-cream-100/95 px-4 py-2.5 backdrop-blur">
        <div className="flex gap-2">
          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">Ürün ara</span>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
            <input
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ürün ara"
              className={`${inputCls} pl-11`}
            />
          </label>
          <button
            type="button"
            className={ghostBtn}
            aria-expanded={bulk}
            onClick={() => setBulk(!bulk)}
          >
            Toplu zam
          </button>
        </div>
        {bulk && (
          <BulkPrice
            categories={menu}
            onClose={() => setBulk(false)}
            onApply={(scope, percent, step) =>
              draft.set((m) =>
                m.map((c) =>
                  scope !== "all" && c.k !== scope
                    ? c
                    : {
                        ...c,
                        items: c.items.map((p) => ({
                          ...p,
                          price: adjust(p.price, percent, step),
                        })),
                      },
                ),
              )
            }
          />
        )}
      </div>

      <div className="mt-3 space-y-8">
        {shown.map((category) => {
          const index = menu.findIndex((c) => c.k === category.k);
          const full = menu[index];
          const hidden = full.items.filter((p) => p.hidden).length;
          const isCollapsed = !q && collapsed.has(category.k);
          return (
            <section
              key={category.k}
              aria-label={category.title || "Yeni kategori"}
            >
              <div className="flex items-center gap-2 pb-2.5 pl-1">
                <button
                  type="button"
                  className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left"
                  aria-expanded={!isCollapsed}
                  onClick={() => toggleCollapsed(category.k)}
                >
                  <ChevronIcon
                    className={`h-5 w-5 shrink-0 text-forest-800 transition-transform duration-200 ${isCollapsed ? "-rotate-90" : ""}`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-2xl leading-tight text-forest-800">
                      {category.title || "Yeni kategori"}
                    </span>
                    <span className="block text-[13px] text-ink-500">
                      {full.items.length} ürün
                      {hidden > 0 && ` · ${hidden} gizli`}
                    </span>
                  </span>
                </button>
                {!q && (
                  <button
                    type="button"
                    className={ghostBtn}
                    aria-expanded={openCategory === category.k}
                    onClick={() =>
                      setOpenCategory(
                        openCategory === category.k ? null : category.k,
                      )
                    }
                  >
                    Düzenle
                  </button>
                )}
              </div>

              {!q && openCategory === category.k && (
                <div className={`${cardCls} mb-3 space-y-4 p-4`}>
                  <Field label="Kategori adı">
                    <input
                      className={inputCls}
                      value={category.title}
                      autoFocus={!category.title}
                      onChange={(e) =>
                        patchCategory(category.k, { title: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Alt başlık">
                    <input
                      className={inputCls}
                      value={category.subtitle}
                      onChange={(e) =>
                        patchCategory(category.k, { subtitle: e.target.value })
                      }
                    />
                  </Field>
                  <Field
                    label="Görünüm"
                    hint="İçecekler fotoğrafsız, sade bir fiyat listesi olarak gösterilir."
                  >
                    <select
                      className={inputCls}
                      value={category.kind ?? "food"}
                      onChange={(e) =>
                        patchCategory(category.k, {
                          kind: e.target.value === "drinks" ? "drinks" : "food",
                        })
                      }
                    >
                      <option value="food">Fotoğraflı kartlar</option>
                      <option value="drinks">Fiyat listesi</option>
                    </select>
                  </Field>
                  <div>
                    <p className="mb-1.5 text-[13px] font-semibold text-ink-700">
                      Anasayfadaki kutu görseli
                    </p>
                    <MediaField
                      kind="image"
                      repo={repo}
                      value={category.image ?? ""}
                      onChange={(image) => patchCategory(category.k, { image })}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 border-t border-forest-800/10 pt-4">
                    <button
                      type="button"
                      className={ghostBtn}
                      disabled={index === 0}
                      onClick={() =>
                        draft.set((m) => move(m, index, index - 1))
                      }
                    >
                      Yukarı taşı
                    </button>
                    <button
                      type="button"
                      className={ghostBtn}
                      disabled={index === menu.length - 1}
                      onClick={() =>
                        draft.set((m) => move(m, index, index + 1))
                      }
                    >
                      Aşağı taşı
                    </button>
                    <button
                      type="button"
                      className={`${dangerBtn} ml-auto`}
                      onClick={() => {
                        const count = full.items.length;
                        if (
                          window.confirm(
                            count
                              ? `"${category.title}" kategorisi ve içindeki ${count} ürün silinsin mi?`
                              : "Bu kategori silinsin mi?",
                          )
                        )
                          draft.set((m) => m.filter((c) => c.k !== category.k));
                      }}
                    >
                      <TrashIcon className="h-4 w-4" />
                      Kategoriyi sil
                    </button>
                  </div>
                </div>
              )}

              {!isCollapsed && (
                <div className={`${cardCls} overflow-hidden`}>
                  <ul className="divide-y divide-forest-800/10">
                    {category.items.map((product) => {
                      const position = full.items.findIndex(
                        (p) => p.k === product.k,
                      );
                      const open = openProduct === product.k;
                      return (
                        <li
                          key={product.k}
                          className={
                            product.hidden ? "bg-cream-100/70" : undefined
                          }
                        >
                          <div className="flex items-center gap-2 py-2 pl-2 pr-3">
                            <button
                              type="button"
                              aria-expanded={open}
                              onClick={() =>
                                setOpenProduct(open ? null : product.k)
                              }
                              className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl px-1 text-left active:bg-cream-200"
                            >
                              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-cream-200">
                                {product.image && (
                                  // eslint-disable-next-line @next/next/no-img-element -- small panel thumbnail
                                  <img
                                    src={product.image}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span
                                  className={`block truncate text-[15px] font-semibold ${
                                    product.hidden
                                      ? "text-ink-500"
                                      : "text-ink-900"
                                  }`}
                                >
                                  {product.name || "Yeni ürün"}
                                </span>
                                {product.hidden ? (
                                  <span className="flex items-center gap-1 text-[12px] font-medium text-ink-500">
                                    <EyeOffIcon className="h-3.5 w-3.5" />
                                    Sitede gizli
                                  </span>
                                ) : (
                                  product.featured && (
                                    <span className="block text-[12px] font-medium text-caramel-600">
                                      Anasayfada
                                    </span>
                                  )
                                )}
                              </span>
                            </button>
                            <PriceInput
                              label={`${product.name || "Yeni ürün"} fiyatı`}
                              value={product.price}
                              changed={priceChanged(product)}
                              onChange={(price) =>
                                patchProduct(category.k, product.k, { price })
                              }
                            />
                          </div>

                          {open && (
                            <div className="space-y-4 border-t border-forest-800/10 bg-cream-50 p-4">
                              <Field label="Ürün adı">
                                <input
                                  className={inputCls}
                                  value={product.name}
                                  autoFocus={!product.name}
                                  onChange={(e) =>
                                    patchProduct(category.k, product.k, {
                                      name: e.target.value,
                                    })
                                  }
                                />
                              </Field>
                              <Field label="Açıklama">
                                <textarea
                                  rows={3}
                                  className={inputCls}
                                  value={product.description ?? ""}
                                  onChange={(e) =>
                                    patchProduct(category.k, product.k, {
                                      description: e.target.value,
                                    })
                                  }
                                />
                              </Field>
                              <div className="grid gap-4 sm:grid-cols-2">
                                <Field
                                  label="Alerjenler"
                                  hint="Virgülle ayırın."
                                >
                                  <ListInput
                                    value={product.allergens ?? []}
                                    placeholder="Fıstık, Gluten"
                                    onChange={(allergens) =>
                                      patchProduct(category.k, product.k, {
                                        allergens,
                                      })
                                    }
                                  />
                                </Field>
                                <Field
                                  label="Etiket"
                                  hint="Fotoğrafın üstünde küçük bir rozet. Boş bırakılabilir."
                                >
                                  <input
                                    className={inputCls}
                                    value={product.tag ?? ""}
                                    maxLength={24}
                                    placeholder="Paylaşmalık"
                                    onChange={(e) =>
                                      patchProduct(category.k, product.k, {
                                        tag: e.target.value,
                                      })
                                    }
                                  />
                                </Field>
                              </div>
                              <div>
                                <p className="mb-1.5 text-[13px] font-semibold text-ink-700">
                                  Fotoğraf
                                </p>
                                <div className="max-w-xs">
                                  <MediaField
                                    kind="image"
                                    repo={repo}
                                    aspect="aspect-square"
                                    value={product.image ?? ""}
                                    onChange={(image) =>
                                      patchProduct(category.k, product.k, {
                                        image,
                                      })
                                    }
                                  />
                                </div>
                              </div>
                              <div className="border-t border-forest-800/10 pt-2">
                                <Toggle
                                  label="Sitede gizle"
                                  hint="Ürün panelde kalır, menüde görünmez. Tükenen ürünler için."
                                  checked={!!product.hidden}
                                  onChange={(on) =>
                                    patchProduct(category.k, product.k, {
                                      hidden: on || undefined,
                                    })
                                  }
                                />
                                <Toggle
                                  label="Anasayfa vitrininde göster"
                                  checked={!!product.featured}
                                  onChange={(on) =>
                                    patchProduct(category.k, product.k, {
                                      featured: on || undefined,
                                    })
                                  }
                                />
                                <Toggle
                                  label="Kategorisinin başında büyük göster"
                                  checked={!!product.lead}
                                  onChange={(on) =>
                                    patchProduct(category.k, product.k, {
                                      lead: on || undefined,
                                    })
                                  }
                                />
                                <Toggle
                                  label="Çok satan"
                                  checked={!!product.bestseller}
                                  onChange={(on) =>
                                    patchProduct(category.k, product.k, {
                                      bestseller: on || undefined,
                                    })
                                  }
                                />
                              </div>
                              {!q && (
                                <div className="flex flex-wrap items-center gap-2 border-t border-forest-800/10 pt-4">
                                  <button
                                    type="button"
                                    className={ghostBtn}
                                    disabled={position === 0}
                                    onClick={() =>
                                      patchItems(category.k, (items) =>
                                        move(items, position, position - 1),
                                      )
                                    }
                                  >
                                    Yukarı
                                  </button>
                                  <button
                                    type="button"
                                    className={ghostBtn}
                                    disabled={
                                      position === full.items.length - 1
                                    }
                                    onClick={() =>
                                      patchItems(category.k, (items) =>
                                        move(items, position, position + 1),
                                      )
                                    }
                                  >
                                    Aşağı
                                  </button>
                                  {menu.length > 1 && (
                                    <select
                                      aria-label="Başka kategoriye taşı"
                                      className={`${ghostBtn} max-w-[11rem]`}
                                      value=""
                                      onChange={(e) =>
                                        e.target.value &&
                                        moveProductTo(
                                          category.k,
                                          product.k,
                                          e.target.value,
                                        )
                                      }
                                    >
                                      <option value="">Taşı…</option>
                                      {menu
                                        .filter((c) => c.k !== category.k)
                                        .map((c) => (
                                          <option key={c.k} value={c.k}>
                                            {c.title || "Yeni kategori"}
                                          </option>
                                        ))}
                                    </select>
                                  )}
                                  <button
                                    type="button"
                                    className={`${dangerBtn} ml-auto`}
                                    onClick={() => {
                                      if (
                                        !product.name ||
                                        window.confirm(
                                          `"${product.name}" silinsin mi?`,
                                        )
                                      )
                                        patchItems(category.k, (items) =>
                                          items.filter(
                                            (p) => p.k !== product.k,
                                          ),
                                        );
                                    }}
                                  >
                                    <TrashIcon className="h-4 w-4" />
                                    Sil
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {!q && (
                    <button
                      type="button"
                      onClick={() => addProduct(category.k)}
                      className="flex min-h-12 w-full items-center justify-center gap-2 border-t border-forest-800/10 text-sm font-bold text-forest-800 active:bg-cream-200"
                    >
                      <PlusIcon className="h-4 w-4" />
                      Ürün ekle
                    </button>
                  )}
                </div>
              )}
            </section>
          );
        })}

        {q && shown.length === 0 && (
          <p className="py-10 text-center text-ink-500">
            &ldquo;{query.trim()}&rdquo; için ürün bulunamadı.
          </p>
        )}

        {!q && (
          <button
            type="button"
            onClick={addCategory}
            className={`${ghostBtn} w-full`}
          >
            <PlusIcon className="h-4 w-4" />
            Kategori ekle
          </button>
        )}
      </div>

      <SaveBar
        dirty={draft.dirty}
        pending={draft.pending}
        status={draft.status}
        onSave={draft.submit}
        onReset={draft.reset}
        note={changedPrices > 0 ? `${changedPrices} fiyat değişti.` : undefined}
      />
    </>
  );
}

/* ───────────── Raising every price at once ───────────── */

function adjust(price: number, percent: number, step: number) {
  if (price <= 0) return price;
  const raw = price * (1 + percent / 100);
  if (!step) return Math.max(0, Math.round(raw * 100) / 100);
  return Math.max(step, Math.round(raw / step) * step);
}

function BulkPrice({
  categories,
  onApply,
  onClose,
}: {
  categories: DraftCategory[];
  onApply: (scope: string, percent: number, step: number) => void;
  onClose: () => void;
}) {
  const [percent, setPercent] = useState("10");
  const [scope, setScope] = useState("all");
  const [step, setStep] = useState(5);
  const value = Number(percent.replace(",", "."));
  const valid =
    percent.trim() !== "" &&
    Number.isFinite(value) &&
    value > -100 &&
    value <= 500 &&
    value !== 0;

  return (
    <div className={`${cardCls} mt-2.5 p-4`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-forest-800">
            Toplu fiyat güncelle
          </h2>
          <p className="mt-1 text-[13px] leading-snug text-ink-500">
            Fiyatlar listede değişir, siz kaydedene kadar siteye yansımaz.
            İndirim için eksi değer yazın.
          </p>
        </div>
        <button
          type="button"
          className={iconBtn}
          aria-label="Kapat"
          onClick={onClose}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Field label="Yüzde">
          <span className="relative block">
            <input
              type="text"
              inputMode="decimal"
              className={`${inputCls} pr-9 tabular-nums`}
              value={percent}
              onChange={(e) => setPercent(e.target.value)}
            />
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-bold text-ink-500">
              %
            </span>
          </span>
        </Field>
        <Field label="Yuvarlama">
          <select
            className={inputCls}
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          >
            <option value={0}>Yok</option>
            <option value={1}>1 ₺</option>
            <option value={5}>5 ₺</option>
            <option value={10}>10 ₺</option>
          </select>
        </Field>
        <Field label="Kapsam" className="col-span-2 sm:col-span-1">
          <select
            className={inputCls}
            value={scope}
            onChange={(e) => setScope(e.target.value)}
          >
            <option value="all">Tüm menü</option>
            {categories.map((c) => (
              <option key={c.k} value={c.k}>
                {c.title || "Yeni kategori"}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <button
        type="button"
        disabled={!valid}
        onClick={() => {
          onApply(scope, value, step);
          onClose();
        }}
        className="mt-4 min-h-12 w-full rounded-xl bg-forest-800 px-5 text-sm font-bold text-gold-300 transition-colors hover:bg-forest-700 disabled:opacity-40"
      >
        Fiyatlara uygula
      </button>
    </div>
  );
}
