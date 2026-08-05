"use client";

import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { formatRwf } from "../../lib/format-rwf";
import Link from "next/link";

export default function PaymentPage() {
  const { cartItems, cartTotal } = useCart();
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // Automatically pull the phone number they typed on the Delivery page
  useEffect(() => {
    const savedDelivery = window.sessionStorage.getItem("typetech_delivery");
    if (savedDelivery) {
      const { phone } = JSON.parse(savedDelivery);
      if (phone) setPhone(phone);
    }
  }, []);

  // Talks to your new MoMo API endpoint
  const handleMoMoPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage("Connecting to MTN Network...");

    try {
      const response = await fetch("/api/momo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: phone,
          amount: cartTotal,
          cartItems: cartItems,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatusMessage("✅ USSD prompt sent! Please check your MTN phone and enter your PIN to approve the payment.");
      } else {
        setStatusMessage("❌ Payment error: " + result.error);
      }
    } catch (error) {
      setStatusMessage("❌ Network connection failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-zinc-900">Payment</h1>
        <p className="mt-2 text-zinc-600">Your cart is empty.</p>
        <Link href="/" className="mt-6 inline-flex rounded-md bg-[#ff6600] px-6 py-3 text-sm font-bold text-white">
          Back to Store
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Complete Payment</h1>
        <p className="text-sm text-zinc-500 mb-6">Total Amount: <span className="font-bold text-black">{formatRwf(cartTotal)}</span></p>

        <form onSubmit={handleMoMoPayment} className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-zinc-800">MTN Mobile Money Number</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-3 text-lg font-medium outline-none focus:ring-2 focus:ring-[#ffcc00]"
              placeholder="e.g. 078X XXX XXX"
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center rounded-md bg-[#ffcc00] px-6 py-4 text-black font-bold hover:bg-[#e6b800] transition disabled:opacity-50"
          >
            {isLoading ? "Processing..." : "Pay with MTN MoMo"}
          </button>
        </form>

        {statusMessage && (
          <div className={`mt-6 p-4 rounded-md text-sm font-semibold ${statusMessage.includes('✅') ? 'bg-green-50 text-green-800 border border-green-200' : statusMessage.includes('❌') ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-blue-50 text-blue-800 border border-blue-200'}`}>
            {statusMessage}
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/checkout" className="text-sm font-semibold text-zinc-500 hover:text-zinc-800">
            ← Back to Delivery Details
          </Link>
        </div>
      </div>
    </main>
  );
}