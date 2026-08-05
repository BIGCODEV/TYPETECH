"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { formatRwf } from "../../lib/format-rwf";
import Link from "next/link";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  
  const [order, setOrder] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login");
        return;
      }
      fetchOrderDetails();
    }
  }, [user, authLoading, id, router]);

  async function fetchOrderDetails() {
    try {
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("*")
        .eq("id", id)
        .single();

      if (orderError) throw orderError;

      if (orderData.user_id !== user?.id) {
        setError("You are not authorized to view this order.");
        setIsLoading(false);
        return;
      }

      setOrder(orderData);

      const { data: itemsData, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", id);

      if (itemsError) throw itemsError;

      setItems(itemsData || []);
    } catch (err: any) {
      console.error("Error fetching order:", err);
      setError("Could not find this order. It may have been deleted.");
    } finally {
      setIsLoading(false);
    }
  }

  if (authLoading || isLoading) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-500 font-bold animate-pulse">Loading receipt...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center bg-zinc-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-red-100 text-center max-w-md">
          <p className="text-red-500 font-bold mb-4">{error}</p>
          <Link href="/orders" className="text-[#ff6600] font-bold hover:underline">
            &larr; Back to My Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 sm:px-6 lg:px-8 print:py-0 print:px-0">
      
      {/* ACTION BAR: Hidden when printing */}
      <div className="mb-6 flex justify-between items-center print:hidden">
        <Link href="/orders" className="text-sm font-semibold text-zinc-500 hover:text-zinc-800 transition">
          &larr; Back to Order History
        </Link>
        
        {/* NEW: Print / Download Button */}
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-zinc-800 transition shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Download PDF
        </button>
      </div>

      {/* RECEIPT CONTAINER: Removes shadows and borders for a clean paper look */}
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden print:border-none print:shadow-none">
        
        {/* RECEIPT HEADER */}
        <div className="border-b border-zinc-200 bg-zinc-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:bg-white print:border-b-2 print:border-black">
          <div>
            <h1 className="text-2xl font-black text-zinc-900">TYPETECH Receipt</h1>
            <p className="text-sm text-zinc-500 font-mono mt-1">Order ID: {order.id}</p>
            <p className="text-sm text-zinc-500 mt-1">
              Placed on {new Date(order.created_at).toLocaleString()}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className={`inline-block px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
              order.status === 'delivered' ? 'bg-green-100 text-green-700' :
              order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
              'bg-yellow-100 text-yellow-700'
            }`}>
              {order.status}
            </span>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* ITEMS LIST */}
          <div className="md:col-span-1">
            <h2 className="text-lg font-bold text-zinc-900 mb-4 border-b border-zinc-100 pb-2">Items Purchased</h2>
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold text-zinc-800">{item.product_name}</p>
                    <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-zinc-900">
                    {formatRwf(item.price_at_time * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            
            <div className="mt-6 pt-4 border-t border-zinc-200 flex justify-between items-center print:border-black">
              <span className="font-black text-zinc-900 uppercase">Total Paid</span>
              <span className="text-xl font-black text-[#ff6600] print:text-black">
                {formatRwf(order.total_amount)}
              </span>
            </div>
          </div>

          {/* DELIVERY & PAYMENT DETAILS */}
          <div className="md:col-span-1 bg-zinc-50 rounded-lg border border-zinc-200 p-5 print:bg-white print:border-black">
            <h2 className="text-md font-bold text-zinc-900 mb-3 border-b border-zinc-200 pb-2 print:border-black">Delivery Details</h2>
            <p className="text-sm text-zinc-800 font-semibold">{order.customer_name}</p>
            <p className="text-sm text-zinc-600 mt-1">{order.customer_phone}</p>
            <p className="text-sm text-zinc-600 mt-1">{order.delivery_address}</p>
            {order.delivery_notes && (
              <p className="text-xs text-zinc-500 mt-2 italic flex gap-1">
                <span className="font-semibold text-zinc-700">Note:</span> {order.delivery_notes}
              </p>
            )}

            <h2 className="text-md font-bold text-zinc-900 mt-6 mb-3 border-b border-zinc-200 pb-2 print:border-black">Payment Info</h2>
            <p className="text-sm text-zinc-600">
              Paid via MTN Mobile Money
            </p>
            <p className="text-sm font-mono text-zinc-500 mt-1">
              Number: {order.momo_number}
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}