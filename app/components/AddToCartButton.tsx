"use client";

import type { InventoryItem } from "../data/inventory";
import { useCart } from "../context/CartContext";

type AddToCartButtonProps = {
  product: InventoryItem;
  className?: string;
  fullWidth?: boolean;
};

export function AddToCartButton({
  product,
  className = "",
  fullWidth = true,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const outOfStock = product.stockQuantity === 0;

  return (
    <button
      type="button"
      disabled={outOfStock}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addItem(product);
      }}
      className={`rounded-md px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        fullWidth ? "w-full" : ""
      } ${
        outOfStock
          ? "cursor-not-allowed bg-zinc-300 text-zinc-500 focus:ring-zinc-400"
          : "bg-[#ff6600] text-white hover:bg-[#e55a00] focus:ring-orange-500"
      } ${className}`}
    >
      {outOfStock ? "Out of Stock" : "Add to Cart"}
    </button>
  );
}
