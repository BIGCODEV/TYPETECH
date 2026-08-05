export const STORE_CATEGORIES = [
  "Power",
  "Audio",
  "Peripherals",
  "Home",
  "Accessories",
] as const;

export type StoreCategory = (typeof STORE_CATEGORIES)[number];
