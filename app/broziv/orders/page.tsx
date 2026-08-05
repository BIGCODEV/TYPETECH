"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { formatRwf } from "../../lib/format-rwf";

export default function OrdersDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data);
    }
    setIsLoading(false);
  }

  async function updateStatus(id: string, newStatus: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", id);
      
    if (!error) {
      fetchOrders();
    } else {
      alert("Failed to update status!");
    }
  }

  return (
    <div className="flex min-h-screen bg-white font-sans">
      {/* Sidebar - Matching the Inventory Page */}
      <aside className="w-64 bg-[#ff6600] text-white flex flex-col shadow-2xl z-10">
        <div className="p-6 text-2xl font-black tracking-widest border-b border-orange-500 bg-[#e55a00]">
          TYPETECH
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <Link href="/" className="block px-4 py-3 text-white hover:bg-orange-800 rounded-lg font-bold transition">← Back to Store</Link>
          <Link href="/broziv" className="block px-4 py-3 text-white hover:bg-orange-800 rounded-lg font-bold transition">Inventory</Link>
          <div className="block px-4 py-3 bg-white text-[#ff6600] rounded-lg font-black shadow-md">Orders</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-slate-50">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black text-black">Live Orders</h1>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-slate-100">
            <h3 className="text-slate-500 text-sm font-black uppercase tracking-widest">Total Orders</h3>
            <p className="text-5xl font-black text-black mt-2">{isLoading ? "..." : orders.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-yellow-100">
            <h3 className="text-yellow-600 text-sm font-black uppercase tracking-widest">Pending</h3>
            <p className="text-5xl font-black text-yellow-500 mt-2">
              {isLoading ? "..." : orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-green-100">
            <h3 className="text-green-600 text-sm font-black uppercase tracking-widest">Delivered</h3>
            <p className="text-5xl font-black text-green-500 mt-2">
              {isLoading ? "..." : orders.filter(o => o.status === 'delivered').length}
            </p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-100 overflow-hidden">
          {isLoading ? (
            <div className="p-10 text-center text-slate-500 font-bold animate-pulse">Loading incoming orders...</div>
          ) : orders.length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-bold">No orders yet. Sit tight!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b-2 border-slate-200 text-slate-800 text-sm uppercase tracking-wider">
                    <th className="p-5 font-black">Date</th>
                    <th className="p-5 font-black">Customer</th>
                    <th className="p-5 font-black">MoMo Number</th>
                    <th className="p-5 font-black">Total</th>
                    <th className="p-5 font-black">Status</th>
                    <th className="p-5 font-black text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-50">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-orange-50 transition-colors">
                      <td className="p-5">
                        <span className="font-bold text-black">{new Date(order.created_at).toLocaleDateString()}</span><br/>
                        <span className="text-sm text-slate-500">{new Date(order.created_at).toLocaleTimeString()}</span>
                      </td>
                      <td className="p-5">
                        <span className="font-bold text-black">{order.customer_name}</span><br/>
                        <span className="text-sm text-slate-500">{order.customer_phone}</span>
                      </td>
                      <td className="p-5 font-mono font-bold text-[#ff6600]">
                        {order.momo_number}
                      </td>
                      <td className="p-5 font-black text-black">
                        {formatRwf(order.total_amount)}
                      </td>
                      <td className="p-5">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <select 
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                          className="bg-white border-2 border-slate-200 text-slate-800 font-bold text-sm rounded-lg focus:ring-[#ff6600] focus:border-[#ff6600] p-2 outline-none cursor-pointer"
                        >
                          <option value="pending">Mark Pending</option>
                          <option value="processing">Mark Processing</option>
                          <option value="delivered">Mark Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
} 