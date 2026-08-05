"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatRwf } from "../lib/format-rwf";
import { SearchBar } from "./SearchBar";
import Logo from "./logo";

function HeaderContent() {
  const { totalItems, cartTotal, cartItems, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // If we are in the secret admin panel, do not render the public header!
  if (pathname && (pathname.includes("/typetech-hq") || pathname.includes("/broziv"))) {
    return null; 
  }
  
  return (
    <>
      <div className="border-b border-orange-600/30 bg-[#ff6600]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <Link href="/">
            <Logo 
              className="h-10 w-auto hover:opacity-90 transition-opacity" 
              boltColor="#ffffff" 
              typeColor="#18181b" 
              techColor="#ffffff" 
            />
          </Link>

          <SearchBar />

          <div className="flex shrink-0 items-center gap-3">
            
            {user ? (
              <div 
                className="relative flex items-center gap-2 cursor-pointer rounded-md bg-white/15 px-3 py-2 text-sm font-medium text-white hover:bg-white/25 transition"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <img 
                  src={user.user_metadata?.avatar_url || "https://www.gravatar.com/avatar/?d=mp"} 
                  alt="Profile" 
                  className="h-6 w-6 rounded-full"
                />
                <span className="hidden sm:inline">
                  {user.user_metadata?.full_name?.split(" ")[0] || "Account"}
                </span>
                
                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-40 flex-col rounded-md bg-white shadow-xl border border-zinc-100 z-50 flex overflow-hidden">
                    <Link 
                      href="/orders"
                      onClick={() => setIsDropdownOpen(false)}
                      className="px-4 py-3 text-left text-sm font-semibold text-zinc-700 hover:bg-zinc-50 border-b border-zinc-100 transition"
                    >
                      My Orders
                    </Link>
                    <button 
                      onClick={() => {
                        logout();
                        setIsDropdownOpen(false);
                      }}
                      className="px-4 py-3 text-left text-sm font-semibold text-zinc-700 hover:bg-red-50 hover:text-red-600 transition"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-md bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex shrink-0 items-center gap-2 rounded-md bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
              aria-label={`Open cart, ${totalItems} items`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>

      {totalItems > 0 ? (
        <div className="border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-2 text-xs text-zinc-600 sm:px-6 lg:px-8">
            <span className="font-medium text-zinc-900">{totalItems}</span> item
            {totalItems === 1 ? "" : "s"} in cart · Subtotal{" "}
            <span className="font-semibold text-[#ff6600]">
              {formatRwf(cartTotal)}
            </span>
            {cartItems.length > 0 ? (
              <span className="ml-2 text-zinc-400">
                ({cartItems.map((i) => i.name).slice(0, 2).join(", ")}
                {cartItems.length > 2 ? "…" : ""})
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

export function Header() {
  return (
    <header className="print:hidden sticky top-0 z-40 shadow-md">
      <div className="bg-[#1a1a2e] text-xs text-zinc-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <span>Rwanda&apos;s trusted tech supplier</span>
          <span>Retail &amp; wholesale accessories</span>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="border-b border-orange-600/30 bg-[#ff6600] px-4 py-4">
            <div className="mx-auto h-10 max-w-7xl animate-pulse rounded-md bg-white/30" />
          </div>
        }
      >
        <HeaderContent />
      </Suspense>
    </header>
  );
}