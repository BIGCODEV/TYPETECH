"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { inventory } from "../data/inventory";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; // <-- NEW: Added Auth Hook
import { formatRwf } from "../lib/format-rwf";

export function CartDrawer() {
  const router = useRouter();
  const { user } = useAuth(); // <-- NEW: Grab the current user state
  const {
    cartItems,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsCartOpen(false);
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, setIsCartOpen]);

  // NEW: The custom handler for the checkout button
  const handleCheckoutClick = () => {
    setIsCartOpen(false); // Close the drawer first
    if (!user) {
      // If they are not logged in, force them to the login screen
      router.push("/login");
    } else {
      // If they are authenticated, let them proceed
      router.push("/checkout");
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
        aria-label="Close cart"
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:w-96 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex shrink-0 items-center justify-between border-b border-zinc-200 px-5 py-4">
          <h2 className="text-lg font-bold text-zinc-900">Your Cart</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
            aria-label="Close cart"
          >
            <span className="text-2xl leading-none">×</span>
          </button>
        </header>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-8 w-8"
                aria-hidden
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <p className="text-base font-medium text-zinc-700">
              Your TYPETECH cart is empty.
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Browse our catalog and add items to get started.
            </p>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="mt-6 rounded-md bg-[#ff6600] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e55a00]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.map((item) => {
                const product = inventory.find((p) => p.id === item.id);
                const imageSrc = product?.imagePaths[0];

                return (
                  <li
                    key={item.id}
                    className="flex gap-3 border-b border-zinc-100 py-4 last:border-0"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-zinc-100">
                      {imageSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={imageSrc}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-zinc-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8"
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

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${item.id}`}
                        onClick={() => setIsCartOpen(false)}
                        className="line-clamp-2 text-sm font-medium text-zinc-900 hover:text-[#ff6600]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-sm font-semibold text-[#ff6600]">
                        {formatRwf(item.retailPriceRWF)}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-zinc-200">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-50"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="flex h-8 w-8 items-center justify-center border-x border-zinc-200 text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={item.quantity >= item.maxStock}
                            className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-zinc-400 transition hover:text-red-600"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-5 w-5"
                            aria-hidden
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="shrink-0 border-t border-zinc-200 bg-white px-5 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600">Total</span>
                <span className="text-xl font-bold text-zinc-900">
                  {formatRwf(cartTotal)}
                </span>
              </div>
              
              {/* NEW: Replaced the inline function with our new custom handler */}
              <button
                type="button"
                onClick={handleCheckoutClick}
                className="mt-4 w-full rounded-md bg-[#ff6600] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#e55a00]"
              >
                Proceed to Checkout
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}