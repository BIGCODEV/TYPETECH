import type { InventoryItem } from "../data/inventory";

export function tokenizeQuery(query: string): string[] {
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

function getSearchableBlob(item: InventoryItem): string {
  return [
    item.name,
    item.id.replace(/-/g, " "),
    item.category,
    item.description ?? "",
    ...(item.compatiblePhones ?? []),
    String(item.retailPriceRWF),
  ]
    .join(" ")
    .toLowerCase();
}

function scoreProduct(item: InventoryItem, tokens: string[]): number {
  const blob = getSearchableBlob(item);
  const name = item.name.toLowerCase();
  const id = item.id.toLowerCase();
  const category = item.category.toLowerCase();

  let score = 0;

  for (const token of tokens) {
    let tokenMatched = false;

    if (name.includes(token)) {
      score += 20;
      tokenMatched = true;
      if (name.startsWith(token)) score += 10;
    }
    if (id.includes(token)) {
      score += 12;
      tokenMatched = true;
    }
    if (category.includes(token)) {
      score += 8;
      tokenMatched = true;
    }
    if (blob.includes(token)) {
      score += 4;
      tokenMatched = true;
    }

    if (!tokenMatched) return 0;
  }

  return score;
}

export type SearchOptions = {
  category?: string | null;
  inStockOnly?: boolean;
};

export function searchInventory(
  items: InventoryItem[],
  rawQuery: string,
  options: SearchOptions = {},
): InventoryItem[] {
  const { category = null, inStockOnly = false } = options;
  const tokens = tokenizeQuery(rawQuery);

  let pool = items;

  if (category) {
    pool = pool.filter((item) => item.category === category);
  }

  if (inStockOnly) {
    pool = pool.filter((item) => item.stockQuantity > 0);
  }

  if (tokens.length === 0) {
    return pool;
  }

  return pool
    .map((item) => ({ item, score: scoreProduct(item, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

export function getSearchSuggestions(
  items: InventoryItem[],
  rawQuery: string,
  options: SearchOptions = {},
  limit = 8,
): InventoryItem[] {
  return searchInventory(items, rawQuery, options).slice(0, limit);
}

export function getInventoryCategories(items: InventoryItem[]): string[] {
  return [...new Set(items.map((item) => item.category))].sort();
}
