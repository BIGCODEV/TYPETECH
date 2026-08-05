"use client";

import { useCart } from "../context/CartContext";

export function CartToast() {
  const { toastMessage, clearToast } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-emerald-200 bg-white px-4 py-3 shadow-lg"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        ✓
      </span>
      <p className="text-sm font-medium text-zinc-800">{toastMessage}</p>
      <button
        type="button"
        onClick={clearToast}
        className="ml-2 text-zinc-400 transition hover:text-zinc-600"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
