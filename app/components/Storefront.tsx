"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { InventoryItem } from "../data/inventory";
import { STORE_CATEGORIES } from "../lib/categories";
import { getInventoryCategories, searchInventory } from "../lib/search";
import { ProductCard } from "./ProductCard";

type StorefrontProps = {
  inventory: InventoryItem[];
};

export function Storefront({ inventory }: StorefrontProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") ?? "";
  const urlCategory = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "relevance";

  const [sidebarCategory, setSidebarCategory] = useState<string | null>(null);

  const allCategories = useMemo(
    () => getInventoryCategories(inventory),
    [inventory],
  );

  const activeCategory = searchQuery
    ? urlCategory || null
    : (sidebarCategory ?? urlCategory) || null;

  useEffect(() => {
    if (!searchQuery) {
      setSidebarCategory(urlCategory || null);
    }
  }, [searchQuery, urlCategory]);

  useEffect(() => {
    if (searchQuery || urlCategory) {
      requestAnimationFrame(() => {
        document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [searchQuery, urlCategory]);

  const filteredProducts = useMemo(() => {
    let results = searchInventory(inventory, searchQuery, {
      category: activeCategory || null,
    });

    if (sort === "price-asc") {
      results = [...results].sort((a, b) => a.retailPriceRWF - b.retailPriceRWF);
    } else if (sort === "price-desc") {
      results = [...results].sort((a, b) => b.retailPriceRWF - a.retailPriceRWF);
    } else if (sort === "name") {
      results = [...results].sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }, [inventory, searchQuery, activeCategory, sort]);

  function selectCategory(category: string | null) {
    setSidebarCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}#products` : "/#products");
  }

  function clearSearch() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    const qs = params.toString();
    router.push(qs ? `/?${qs}#products` : "/#products");
  }

  const sectionTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : activeCategory ?? "All Products";

  return (
    <>
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-xs text-zinc-600 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Verified stock on top items
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Kigali delivery available
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Pay with MTN MoMo (checkout)
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="font-semibold text-zinc-900">TYPETECH</span> ·
            Wholesale &amp; Retail
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-100">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-[240px_1fr]">
          <aside className="border-b border-zinc-200 bg-white lg:border-b-0 lg:border-r">
            <div className="bg-[#1a1a2e] px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white">
              All Categories
            </div>
            <nav className="py-2">
              <button
                type="button"
                onClick={() => selectCategory(null)}
                className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-orange-50 hover:text-[#ff6600] ${
                  !activeCategory
                    ? "border-l-4 border-[#ff6600] bg-orange-50 font-semibold text-[#ff6600]"
                    : "border-l-4 border-transparent text-zinc-700"
                }`}
              >
                All Products
              </button>
              {STORE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-orange-50 hover:text-[#ff6600] ${
                    activeCategory === category
                      ? "border-l-4 border-[#ff6600] bg-orange-50 font-semibold text-[#ff6600]"
                      : "border-l-4 border-transparent text-zinc-700"
                  }`}
                >
                  {category}
                </button>
              ))}
              {allCategories
                .filter(
                  (c) =>
                    !(STORE_CATEGORIES as readonly string[]).includes(c),
                )
                .map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => selectCategory(category)}
                    className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-orange-50 hover:text-[#ff6600] ${
                      activeCategory === category
                        ? "border-l-4 border-[#ff6600] bg-orange-50 font-semibold text-[#ff6600]"
                        : "border-l-4 border-transparent text-zinc-700"
                    }`}
                  >
                    {category}
                  </button>
                ))}
            </nav>
          </aside>

          <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-[#ff6600] via-[#ea580c] to-[#c2410c] p-8 sm:min-h-[320px] sm:p-12">
            <div className="relative z-10 max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-orange-100">
                TYPETECH Wholesale &amp; Retail
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Premium Tech Accessories at Competitive Prices
              </h1>
              <p className="mt-4 text-base text-orange-50 sm:text-lg">
                Chargers, audio gear, peripherals, and phone accessories —
                sourced for quality and value across Rwanda.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#products"
                  className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-bold text-[#ff6600] shadow transition hover:bg-orange-50"
                >
                  Browse Catalog
                </Link>
                <Link
                  href="/#products"
                  className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Trending Deals
                </Link>
              </div>
            </div>
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-64 w-64 rounded-full bg-white/10"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-12 right-1/4 h-48 w-48 rounded-full bg-black/10"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.16),transparent_45%)]"
              aria-hidden
            />
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900">{sectionTitle}</h2>
            <p className="mt-1 text-sm text-zinc-500">
              {filteredProducts.length} product
              {filteredProducts.length === 1 ? "" : "s"}
              {activeCategory && !searchQuery ? ` in ${activeCategory}` : ""}
            </p>
            {searchQuery ? (
              <button
                type="button"
                onClick={clearSearch}
                className="mt-2 text-sm font-medium text-[#ff6600] hover:underline"
              >
                Clear search
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-products" className="text-sm text-zinc-600">
              Sort:
            </label>
            <select
              id="sort-products"
              value={sort}
              onChange={(event) => {
                const params = new URLSearchParams(searchParams.toString());
                if (event.target.value === "relevance") {
                  params.delete("sort");
                } else {
                  params.set("sort", event.target.value);
                }
                const qs = params.toString();
                router.push(qs ? `/?${qs}#products` : "/#products");
              }}
              className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-800"
            >
              <option value="relevance">Best match</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-lg font-medium text-zinc-700">No products found</p>
            <p className="mt-2 text-sm text-zinc-500">
              Try different keywords, a broader term (e.g. &ldquo;charger&rdquo;,
              &ldquo;iPhone&rdquo;, &ldquo;Samsung&rdquo;), or clear filters.
            </p>
            {searchQuery ? (
              <button
                type="button"
                onClick={clearSearch}
                className="mt-4 rounded-md bg-[#ff6600] px-5 py-2 text-sm font-semibold text-white hover:bg-[#e55a00]"
              >
                Clear search
              </button>
            ) : null}
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
