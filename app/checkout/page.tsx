"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatRwf } from "../lib/format-rwf";

type GeoState =
  | { status: "idle" }
  | { status: "unsupported" }
  | { status: "requesting" }
  | { status: "granted"; lat: number; lng: number; accuracy?: number }
  | { status: "denied" | "error" };

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  
  // States
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [geo, setGeo] = useState<GeoState>({ status: "idle" });
  const [isGpsHelpOpen, setIsGpsHelpOpen] = useState(false);

  // THE GUARD: Redirect to login if unauthenticated
  useEffect(() => {
    if (user === null) {
      router.push("/login");
    }
  }, [user, router]);

  // Pre-fill user data when it loads
  useEffect(() => {
    if (user?.user_metadata?.full_name && !fullName) {
      setFullName(user.user_metadata.full_name);
    }
  }, [user]);

  // Geolocation setup
  const canUseGeolocation = useMemo(
    () => typeof navigator !== "undefined" && "geolocation" in navigator,
    [],
  );

  useEffect(() => {
    if (!canUseGeolocation) setGeo({ status: "unsupported" });
  }, [canUseGeolocation]);

  useEffect(() => {
    if (geo.status === "denied") {
      setIsGpsHelpOpen(true);
    }
  }, [geo.status]);

  function requestLocation() {
    if (!canUseGeolocation) {
      setGeo({ status: "unsupported" });
      setIsGpsHelpOpen(true);
      return;
    }

    setGeo({ status: "requesting" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({
          status: "granted",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
      },
      () => setGeo({ status: "denied" }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }

  // --- EARLY RETURNS (Loading states & Empty carts) ---

  // 1. Prevent checkout UI from flashing before the login redirect happens
  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#ff6600] border-t-transparent"></div>
      </div>
    );
  }

  // 2. Prevent checkout if cart is empty
  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-zinc-900">Checkout</h1>
        <p className="mt-2 text-zinc-600">
          Your cart is empty. Add some items before checkout.
        </p>
        <Link
          href="/#products"
          className="mt-6 inline-flex rounded-md bg-[#ff6600] px-6 py-3 text-sm font-bold text-white hover:bg-[#e55a00]"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  // --- MAIN CHECKOUT UI ---
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {isGpsHelpOpen ? (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Enable location">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsGpsHelpOpen(false)}
            aria-label="Close"
          />
          <div className="absolute left-1/2 top-1/2 w-[min(560px,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-zinc-900">
                  Turn on location for accurate delivery
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  We can’t force-enable GPS from the browser, but you can enable it in your device settings and try again.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGpsHelpOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                aria-label="Close"
              >
                <span className="text-2xl leading-none">×</span>
              </button>
            </div>

            <div className="px-6 py-5">
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
                <p className="text-sm font-semibold text-zinc-900">Quick steps</p>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-zinc-700">
                  <li>
                    <span className="font-semibold">Android (Chrome)</span>: Enable <span className="font-semibold">Location</span> in phone settings, then in Chrome tap the <span className="font-semibold">padlock</span> → <span className="font-semibold">Permissions</span> → <span className="font-semibold">Location</span> → <span className="font-semibold">Allow</span>.
                  </li>
                  <li>
                    <span className="font-semibold">iPhone (Safari)</span>: Settings → <span className="font-semibold">Privacy &amp; Security</span> → <span className="font-semibold">Location Services</span> ON, then Settings → <span className="font-semibold">Safari</span> → <span className="font-semibold">Location</span> → <span className="font-semibold">Allow</span>.
                  </li>
                  <li>
                    Return here and tap <span className="font-semibold">Retry GPS</span>.
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsGpsHelpOpen(false)}
                  className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50"
                >
                  Enter address manually
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsGpsHelpOpen(false);
                    requestLocation();
                  }}
                  className="rounded-md bg-[#ff6600] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#e55a00]"
                >
                  Retry GPS
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <section className="flex-1 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">
                Delivery Details
              </h1>
              <p className="mt-1 text-sm text-zinc-500">
                Enter your address. If you allow GPS, we&apos;ll capture an
                approximate location to help the rider.
              </p>
            </div>
            <Link
              href="/#products"
              className="text-sm font-semibold text-[#ff6600] hover:text-[#c2410c]"
            >
              ← Back to store
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-zinc-800">
                Full name
              </span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="e.g. Jean N."
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-zinc-800">
                Phone number
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="e.g. 07xx xxx xxx"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-zinc-800">
                Delivery address
              </span>
              <input
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="District, sector, cell, street/landmark"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-zinc-800">
                Notes for delivery (optional)
              </span>
              <textarea
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                className="mt-1 min-h-24 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Gate color, floor, call before arrival, etc."
              />
            </label>
          </div>

          <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  Location (GPS)
                </p>
                <p className="text-sm text-zinc-600">
                  {geo.status === "granted"
                    ? `Captured: ${geo.lat.toFixed(5)}, ${geo.lng.toFixed(5)}`
                    : geo.status === "requesting"
                      ? "Requesting location…"
                      : geo.status === "unsupported"
                        ? "GPS not supported on this device."
                        : geo.status === "denied"
                          ? "Location blocked. Tap “Help” to enable it, or enter your address above."
                          : "Optional: helps with accurate delivery."}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsGpsHelpOpen(true)}
                  className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50"
                >
                  Help
                </button>
                <button
                  type="button"
                  onClick={requestLocation}
                  disabled={geo.status === "requesting" || geo.status === "unsupported"}
                  className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {geo.status === "granted" ? "Refresh GPS" : "Use GPS"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-500">
              Next: choose payment method (MTN MoMo).
            </p>
            <Link
              href="/checkout/payment"
              onClick={() => {
                const gps =
                  geo.status === "granted"
                    ? { lat: geo.lat, lng: geo.lng, accuracy: geo.accuracy }
                    : undefined;
                
                window.sessionStorage.setItem(
                  "typetech_delivery",
                  JSON.stringify({
                    fullName,
                    phone,
                    addressLine,
                    deliveryNotes,
                    gps,
                    email: user?.email || null 
                  }),
                );
              }}
              className="inline-flex items-center justify-center rounded-md bg-[#ff6600] px-6 py-3 text-sm font-bold text-white hover:bg-[#e55a00]"
            >
              Continue to Payment
            </Link>
          </div>
        </section>

        <aside className="w-full shrink-0 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm lg:w-[360px]">
          <h2 className="text-lg font-bold text-zinc-900">Order Summary</h2>
          <ul className="mt-4 space-y-3">
            {cartItems.map((line) => (
              <li key={line.id} className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {line.name}
                  </p>
                  <p className="text-xs text-zinc-500">Qty: {line.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-zinc-900">
                  {formatRwf(line.retailPriceRWF * line.quantity)}
                </p>
              </li>
            ))}
          </ul>
          
          <div className="mt-6 border-t border-zinc-200 pt-4 flex items-center justify-between">
            <span className="text-base font-black text-zinc-900 uppercase">Grand Total</span>
            <span className="text-xl font-black text-[#ff6600]">
              {formatRwf(cartTotal)}
            </span>
          </div>

        </aside>
      </div>
    </main>
  );
}