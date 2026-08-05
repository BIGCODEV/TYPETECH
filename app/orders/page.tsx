"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { formatRwf } from "../lib/format-rwf";
import Link from "next/link";

export default function MyOrdersPage() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    // Only fetch orders if the user is actually logged in
    if (!loading && user) {
      fetchMyOrders();
    } else if (!loading && !user) {
      setIsFetching(false);
    }
  }, [user, loading]);

  async function fetchMyOrders() {
    // Ask Supabase ONLY for orders that belong to this specific user ID
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data);
    }
    setIsFetching(false);
  }

  if (loading || isFetching) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-500 font-bold animate-pulse">Loading your orders...</p>
      </main>
    );
  }

  // If someone manually types /orders but isn't logged in, tell them to log in
  if (!user) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center bg-zinc-50 p-4">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">My Orders</h1>
        <p className="text-zinc-500 mb-6">Please sign in to view your order history.</p>
        <Link href="/login" className="bg-[#ff6600] text-white px-6 py-3 rounded-lg font-bold">
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 min-h-[70vh]">
      <h1 className="text-3xl font-black text-zinc-900 mb-8">Order History</h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center shadow-sm">
          <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-zinc-900 mb-2">No orders yet</h2>
          <p className="text-zinc-500 mb-6">When you buy something, it will show up here.</p>
          <Link href="/#products" className="text-[#ff6600] font-bold hover:underline">
            Start Shopping &rarr;
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            // THIS IS THE UPDATED LINK SECTION!
            <Link 
              href={`/orders/${order.id}`} 
              key={order.id} 
              className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#ff6600] hover:shadow-md transition cursor-pointer block"
            >
              <div>
                <p className="text-sm text-zinc-500 font-medium mb-1">
                  Order placed on {new Date(order.created_at).toLocaleDateString()}
                </p>
                <p className="text-lg font-black text-zinc-900">
                  {formatRwf(order.total_amount)}
                </p>
                <p className="text-sm text-zinc-600 mt-2 truncate max-w-xs">
                  <span className="font-semibold">Delivery to:</span> {order.delivery_address}
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2">
                <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {order.status}
                </span>
                <p className="text-xs text-zinc-400 font-mono">Order ID: {order.id.split("-")[0]}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}