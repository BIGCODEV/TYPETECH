"use client";

import Link from "next/link";
import type { InventoryItem } from "../data/inventory";
import { formatRwf } from "../lib/format-rwf";
import { AddToCartButton } from "./AddToCartButton";
import { ProductReviews } from "./ProductReviews";

type ProductDetailProps = {
  product: InventoryItem;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const outOfStock = product.stockQuantity === 0;
  const thumbnails = product.imagePaths.length > 0 ? product.imagePaths : [null, null, null, null];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-[#ff6600] transition hover:text-[#c2410c]"
      >
        ← Back to Store
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="aspect-square w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
            {product.imagePaths[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imagePaths[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 text-zinc-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-24 w-24 opacity-40"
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
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {thumbnails.slice(0, 4).map((path, index) => (
              <div
                key={path ?? `thumb-${index}`}
                className={`aspect-square rounded-md border bg-zinc-100 ${
                  index === 0 ? "border-[#ff6600] ring-1 ring-[#ff6600]" : "border-zinc-200"
                }`}
              >
                {path ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={path}
                    alt=""
                    className="h-full w-full rounded-md object-cover"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="inline-block rounded bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-[#c2410c]">
            {product.category}
          </span>

          <h1 className="mt-3 text-2xl font-bold leading-tight text-zinc-900 sm:text-3xl lg:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-3xl font-bold text-[#ff6600]">
            {formatRwf(product.retailPriceRWF)}
          </p>

          <div className="mt-4">
            {outOfStock ? (
              <span className="inline-flex items-center rounded-full bg-red-100 px-4 py-1.5 text-sm font-semibold text-red-700">
                Out of Stock
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800">
                In Stock — {product.stockQuantity} available
              </span>
            )}
          </div>

          <div className="mt-6 max-w-md">
            <AddToCartButton product={product} fullWidth />
          </div>

          <section className="mt-8 rounded-lg border border-zinc-200 bg-zinc-50 p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-zinc-500">
              Product Description
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-700">
              {product.description ??
                "High-quality tech accessory from TYPETECH. Contact us for bulk pricing and compatibility questions."}
            </p>
          </section>

          {product.compatiblePhones && product.compatiblePhones.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-lg font-bold text-zinc-900">Compatible Devices</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Verified fit for the following models
              </p>
              <ul className="mt-4 columns-1 gap-2 sm:columns-2 lg:columns-3">
                {product.compatiblePhones.map((phone) => (
                  <li key={phone} className="mb-2 break-inside-avoid">
                    <span className="inline-block rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 shadow-sm">
                      {phone}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>

      {/* --- NEW: The Reviews Component --- */}
      <ProductReviews productId={product.id} />
      
    </main>
  );
}