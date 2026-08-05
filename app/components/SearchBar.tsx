"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { inventory } from "../data/inventory";
import {
  getInventoryCategories,
  getSearchSuggestions,
} from "../lib/search";
import { formatRwf } from "../lib/format-rwf";

export function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);

  const urlQuery = searchParams.get("search") ?? "";
  const urlCategory = searchParams.get("category") ?? "";

  const [query, setQuery] = useState(urlQuery);
  const [department, setDepartment] = useState(urlCategory);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const categories = useMemo(() => getInventoryCategories(inventory), []);

  const suggestions = useMemo(() => {
    if (query.trim().length < 1) return [];
    return getSearchSuggestions(inventory, query, {
      category: department || null,
    });
  }, [query, department]);

  useEffect(() => {
    setQuery(urlQuery);
    setDepartment(urlCategory);
  }, [urlQuery, urlCategory]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const runSearch = useCallback(
    (searchText: string, categoryValue: string) => {
      const params = new URLSearchParams();
      const trimmed = searchText.trim();
      if (trimmed) params.set("search", trimmed);
      if (categoryValue) params.set("category", categoryValue);

      const qs = params.toString();
      router.push(qs ? `/?${qs}#products` : "/#products");
      setIsOpen(false);
      setHighlightIndex(-1);
    },
    [router],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (highlightIndex >= 0 && suggestions[highlightIndex]) {
      router.push(`/product/${suggestions[highlightIndex].id}`);
      setIsOpen(false);
      return;
    }
    runSearch(query, department);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightIndex((i) => (i + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setHighlightIndex(-1);
    }
  }

  return (
    <div ref={containerRef} className="relative min-w-0 flex-1">
      <form
        onSubmit={handleSubmit}
        className="flex min-w-0 items-stretch overflow-hidden rounded-md shadow-sm"
        role="search"
      >
        <label htmlFor="search-department" className="sr-only">
          Department
        </label>
        <select
          id="search-department"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="max-w-[7.5rem] shrink-0 border-0 border-r border-zinc-200 bg-zinc-50 px-2 py-2.5 text-xs font-medium text-zinc-700 outline-none sm:max-w-[9rem] sm:text-sm"
        >
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label htmlFor="search-input" className="sr-only">
          Search products
        </label>
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setHighlightIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search by name, brand, device, category..."
          className="min-w-0 flex-1 border-0 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 sm:px-4"
          autoComplete="off"
        />

        <button
          type="submit"
          className="shrink-0 bg-[#c2410c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9a3412] sm:px-6"
        >
          Search
        </button>
      </form>

      {isOpen && query.trim().length > 0 ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[min(24rem,70vh)] overflow-hidden rounded-md border border-zinc-200 bg-white shadow-xl">
          {suggestions.length > 0 ? (
            <ul className="overflow-y-auto py-1" role="listbox">
              {suggestions.map((product, index) => (
                <li key={product.id} role="option" aria-selected={index === highlightIndex}>
                  <Link
                    href={`/product/${product.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 transition hover:bg-orange-50 ${
                      index === highlightIndex ? "bg-orange-50" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-zinc-100 text-zinc-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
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
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-zinc-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {product.category} · {formatRwf(product.retailPriceRWF)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
              <li className="border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => runSearch(query, department)}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-[#ff6600] hover:bg-orange-50"
                >
                  View all results for &ldquo;{query.trim()}&rdquo;
                </button>
              </li>
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm text-zinc-500">
              No matches yet. Press Search to scan the full catalog.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
