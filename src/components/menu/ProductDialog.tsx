"use client";

import { Pic as Image } from "@/components/Pic";
import type { RefObject } from "react";
import { formatPrice, type Product } from "@/data/menu";
import { CloseIcon } from "../icons";
import { Allergens, ProductTags } from "./MenuItem";

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  product: Product | null;
};

/**
 * Enlarged view of one product. Native <dialog> gives the focus trap, Escape
 * and inert background; a click on the backdrop closes it.
 */
export function ProductDialog({ dialogRef, product }: Props) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="product-dialog fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92svh] w-full max-w-none overflow-hidden rounded-t-[2rem] bg-cream-50 p-0 text-ink-900 shadow-soft md:inset-0 md:m-auto md:max-h-[min(86svh,640px)] md:w-[min(92vw,920px)] md:rounded-[2rem]"
    >
      {product && (
        <div className="grid max-h-[92svh] overflow-y-auto md:max-h-[min(86svh,640px)] md:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/3] bg-cream-200 md:aspect-auto md:min-h-[520px]">
            {product.image && (
              <Image
                key={product.slug}
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 768px) 500px, 100vw"
                className="object-cover"
              />
            )}
          </div>
          <div className="flex flex-col p-6 pb-8 sm:p-8 md:justify-center md:p-10">
            <ProductTags product={product} />
            <h2
              id="product-dialog-title"
              className="mt-4 font-display text-3xl leading-[1.05] text-forest-800 md:text-4xl"
            >
              {product.name}
            </h2>
            <p className="mt-3 font-display text-2xl lining-nums tabular-nums text-forest-800">
              {formatPrice(product.price)}
            </p>
            {product.description && (
              <p className="mt-5 text-[15px] leading-relaxed text-ink-700">
                {product.description}
              </p>
            )}
            <Allergens product={product} className="mt-5" />
            <button
              type="button"
              onClick={close}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-forest-800 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-gold-300 transition-[background-color,transform] duration-150 ease-out hover:bg-forest-700 active:scale-[0.97] md:self-start"
            >
              Menüye dön
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={close}
        aria-label="Kapat"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/90 text-forest-800 shadow-card backdrop-blur transition-transform duration-150 ease-out active:scale-[0.94]"
      >
        <CloseIcon className="h-5 w-5" />
      </button>
    </dialog>
  );
}
