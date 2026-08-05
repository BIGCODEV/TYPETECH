"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { formatRwf } from "../../lib/format-rwf";

export default function PaymentPage() {
  const router = useRouter();
  const { cartItems, cartTotal } = useCart();
  const { user } = useAuth();
  
  const [momoNumber, setMomoNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAwaitingPin, setIsAwaitingPin] = useState(false); // NEW: UI state for phone prompt
  const [deliveryData, setDeliveryData] = useState<any>(null);
  const [error, setError] = useState("");

  // Grab the delivery data we saved in the previous step
  useEffect(() => {
    const savedData = window.sessionStorage.getItem("typetech_delivery");
    if (savedData) {
      setDeliveryData(JSON.parse(savedData));
    } else {
      router.push("/checkout");
    }
  }, [router]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError("");

    try {
      // 1. Save the main Order to Supabase
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user?.id || null,
          customer_email: deliveryData.email,
          customer_name: deliveryData.fullName,
          customer_phone: deliveryData.phone,
          delivery_address: deliveryData.addressLine,
          delivery_notes: deliveryData.deliveryNotes,
          gps_lat: deliveryData.gps?.lat || null,
          gps_lng: deliveryData.gps?.lng || null,
          total_amount: cartTotal,
          momo_number: momoNumber,
          status: "pending"
        })
        .select("id")
        .single();

      if (orderError) throw orderError;

      // 2. Save all the individual Cart Items to Supabase
      const orderItems = cartItems.map((item) => ({
        order_id: orderData.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price_at_time: item.retailPriceRWF
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // 3. NEW: Trigger the Mobile Money Push via your secure API
      setIsAwaitingPin(true); // Change UI to tell user to check their phone

      const paymentResponse = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          momoNumber: momoNumber,
          amount: cartTotal,
          orderId: orderData.id
        })
      });

      const paymentResult = await paymentResponse.json();

      if (!paymentResponse.ok || !paymentResult.success) {
        throw new Error(paymentResult.error || "Failed to trigger MoMo prompt.");
      }

      // 4. Success! Clear the delivery data and go to the success page
      window.sessionStorage.removeItem("typetech_delivery");
      router.push("/success");

    } catch (err: any) {
      console.error("Order Failed:", err);
      setError(err.message || "Something went wrong saving your order. Please try again.");
      setIsProcessing(false);
      setIsAwaitingPin(false);
    }
  };

  if (!deliveryData) return null;

  return (
    <main className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm text-center">
        
        {!isAwaitingPin ? (
          <>
            <h1 className="text-2xl font-bold text-zinc-900 mb-2">Complete Payment</h1>
            <p className="text-zinc-500 mb-8">
              Total Amount: <span className="font-bold text-zinc-900">{formatRwf(cartTotal)}</span>
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-black text-[#ffcc00] mb-2 animate-pulse">Check Your Phone!</h1>
            <p className="text-zinc-600 mb-8 font-medium">
              We have sent a prompt to <span className="font-bold text-zinc-900">{momoNumber}</span>. <br/>
              Please enter your Mobile Money PIN to authorize the payment of {formatRwf(cartTotal)}.
            </p>
          </>
        )}

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handlePayment} className={`space-y-6 text-left ${isAwaitingPin ? 'opacity-50 pointer-events-none' : ''}`}>
          <div>
            <label className="block text-sm font-semibold text-zinc-800 mb-2">
              MTN Mobile Money Number
            </label>
            <input
              required
              type="tel"
              value={momoNumber}
              onChange={(e) => setMomoNumber(e.target.value)}
              className="w-full rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3 text-lg outline-none focus:border-[#ffcc00] focus:ring-2 focus:ring-[#ffcc00]/20"
              placeholder="e.g. 078X XXX XXX"
              disabled={isProcessing}
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full rounded-md bg-[#ffcc00] px-6 py-4 text-lg font-black text-zinc-900 transition hover:bg-[#e6b800] shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAwaitingPin ? "Awaiting PIN Entry..." : isProcessing ? "Processing Order..." : "Pay with MTN MoMo"}
          </button>

          {!isAwaitingPin && (
            <div className="text-center mt-6">
              <Link
                href="/checkout"
                className="text-sm font-semibold text-zinc-500 hover:text-zinc-800"
              >
                ← Back to Delivery Details
              </Link>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}