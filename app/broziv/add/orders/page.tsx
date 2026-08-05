"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import { formatRwf } from "../../../lib/format-rwf";

export default function OrdersDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setOrders(data);
    } else if (error) {
      console.error("Error fetching orders:", error);
    }
    setLoading(false);
  }

  async function markAsCompleted(id: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status: "completed" })
      .eq("id", id);

    if (!error) {
      fetchOrders();
    } else {
      alert("Failed to update order status.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 flex items-center justify-center">
        <div className="text-[#ff6600] font-black text-2xl animate-pulse uppercase tracking-widest">
          Loading Orders...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-black text-black uppercase tracking-wide">Order Management</h1>
            <p className="text-slate-500 mt-2 font-medium">Review fulfillment and track incoming revenue.</p>
          </div>
          <Link href="/broziv" className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-3 px-6 rounded-lg transition">
            ← Back to Inventory
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-100 overflow-hidden">
          {orders.length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-bold">
              No orders yet. They will appear here once customers start buying!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b-2 border-slate-200">
                    <th className="p-4 text-sm font-black text-slate-700 uppercase tracking-wide">Date</th>
                    <th className="p-4 text-sm font-black text-slate-700 uppercase tracking-wide">Customer</th>
                    <th className="p-4 text-sm font-black text-slate-700 uppercase tracking-wide">Revenue (Total)</th>
                    <th className="p-4 text-sm font-black text-slate-700 uppercase tracking-wide">Status</th>
                    <th className="p-4 text-sm font-black text-slate-700 uppercase tracking-wide text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50 transition">
                      <td className="p-4 text-slate-600 text-sm font-medium">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-black">{order.customer_name}</div>
                        <div className="text-xs text-slate-500 uppercase font-semibold mt-1">{order.customer_phone}</div>
                      </td>
                      <td className="p-4 font-black text-black">
                        {formatRwf(order.cart_total)}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          order.status === 'completed' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {order.status !== 'completed' && (
                          <button 
                            onClick={() => markAsCompleted(order.id)}
                            className="bg-black hover:bg-zinc-800 text-white text-xs font-bold py-2 px-4 rounded transition shadow-sm"
                          >
                            Mark Completed
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}