"use client";

import Link from "next/link";
import type { InventoryItem } from "../data/inventory";
import { formatRwf } from "../lib/format-rwf";
import { AddToCartButton } from "./AddToCartButton";

type ProductCardProps = {
  product: InventoryItem;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg">
      <Link href={`/product/${product.id}`} className="group block flex-1">
        <div className="relative aspect-square w-full bg-zinc-100">
          {product.imagePaths[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imagePaths[0]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-100 text-zinc-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 opacity-40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-zinc-700 shadow-sm">
            {product.category}
          </span>
          {product.stockQuantity === 0 ? (
            <span className="absolute right-2 top-2 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              Out of Stock
            </span>
          ) : null}
        </div>
        <div className="p-4">
          <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-zinc-900 group-hover:text-[#ff6600]">
            {product.name}
          </h3>
          <div className="mt-2 flex items-end justify-between gap-3">
            <p className="text-lg font-extrabold tracking-tight text-[#c2410c]">
            {formatRwf(product.retailPriceRWF)}
            </p>
            <span className="text-xs text-zinc-400">TYPETECH</span>
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <AddToCartButton product={product} />
      </div>
    </li>
  );
}
