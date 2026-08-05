"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabase'; // Connecting your live database
import { inventory } from '../data/inventory'; // Brings in your local master catalog

export default function AdminDashboard() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Grabs the real data from Supabase when the page loads
  useEffect(() => {
    async function fetchInventory() {
      const { data, error } = await supabase.from("inventory").select("*");
      if (data) {
        setItems(data);
      }
      setLoading(false);
    }
    fetchInventory();
  }, []);

  // --- ADMIN FUNCTION TO PUSH MULTI-IMAGE CATALOG TO SUPABASE ---
  async function seedSupabaseDatabase() {
    setUploading(true);

    // Format local TypeScript items to include the dynamic 'images' array column
    const formattedItems = inventory.map((item) => ({
      product_name: item.name,
      category: item.category,
      price_rwf: item.retailPriceRWF,
      stock_level: item.stockQuantity,
      images: item.imagePaths.length > 0 ? item.imagePaths : [], // Pushes full image array
      image_url: item.imagePaths[0] || "", // Retains primary photo fallback
      description: item.description || "High quality TYPETECH accessory.",
    }));

    // Send the catalog to Supabase
    const { error } = await supabase
      .from("inventory")
      .insert(formattedItems);

    setUploading(false);

    if (error) {
      alert("Upload Error: " + error.message + "\n\nTip: Make sure RLS (Row-Level Security) is temporarily disabled in your Supabase Table Editor!");
      console.error(error);
    } else {
      alert("SUCCESS! All multi-image TYPETECH products have been pushed to Supabase!");
      window.location.reload(); 
    }
  }

  const totalProducts = items.length;
  const outOfStockItems = items.filter(item => item.stock_level === 0).length; 

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setItems(items.filter(item => item.id !== id));
      const { error } = await supabase.from("inventory").delete().eq("id", id);
      if (error) {
        alert("Failed to delete from database!");
        console.error(error);
      }
    }
  };

  const handleStockChange = async (id: string, change: number) => {
    const itemToUpdate = items.find(item => item.id === id);
    if (!itemToUpdate) return;
    const newStock = Math.max(0, itemToUpdate.stock_level + change);

    setItems(items.map(item => {
      if (item.id === id) return { ...item, stock_level: newStock };
      return item;
    }));

    const { error } = await supabase
      .from("inventory")
      .update({ stock_level: newStock })
      .eq("id", id);
      
    if (error) {
      alert("Failed to update database!");
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-white font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#ff6600] text-white flex flex-col shadow-2xl z-10">
        <div className="p-6 text-2xl font-black tracking-widest border-b border-orange-500 bg-[#e55a00]">
          TYPETECH
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <Link href="/" className="block px-4 py-3 text-white hover:bg-orange-800 rounded-lg font-bold transition">← Back to Store</Link>
          <div className="block px-4 py-3 bg-white text-[#ff6600] rounded-lg font-black shadow-md">Inventory</div>
          <Link href="/broziv/orders" className="block px-4 py-3 text-white hover:bg-orange-800 rounded-lg font-bold transition">Orders</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-slate-50">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black text-black">Inventory Engine</h1>
          <Link href="/broziv/add" className="bg-black hover:bg-zinc-800 text-white px-6 py-3 rounded-lg shadow-lg font-bold transition-colors inline-block">
            + Add New Product
          </Link>
        </div>

        {/* Database Sync Control Card */}
        <div className="bg-[#ff6600]/10 border-2 border-dashed border-[#ff6600] p-6 rounded-2xl mb-10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div>
            <h3 className="text-lg font-black text-black uppercase tracking-wide">
              Database Sync Engine (Multi-Image Array)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Push your local <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-xs font-bold text-black">inventory.ts</code> master catalog directly into your live Supabase database with full image arrays.
            </p>
          </div>
          <button
            onClick={seedSupabaseDatabase}
            disabled={uploading}
            className="bg-[#ff6600] hover:bg-[#e55c00] text-white font-black py-3 px-6 rounded-xl shadow-lg transition-all whitespace-nowrap disabled:opacity-50 cursor-pointer"
          >
            {uploading ? "Pushing Catalog to Cloud..." : "⚡ Sync Catalog to Supabase"}
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-slate-100">
            <h3 className="text-slate-500 text-sm font-black uppercase tracking-widest">Total Stock</h3>
            <p className="text-5xl font-black text-black mt-2">{loading ? "..." : totalProducts}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-red-100">
            <h3 className="text-red-500 text-sm font-black uppercase tracking-widest">Out of Stock</h3>
            <p className="text-5xl font-black text-red-600 mt-2">{loading ? "..." : outOfStockItems}</p>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-100 overflow-hidden">
          {loading ? (
            <div className="p-10 text-center text-slate-500 font-bold animate-pulse">Connecting to live database...</div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center text-slate-500 font-bold">No products found. Click the sync button above to import your catalog!</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-200 text-slate-800 text-sm uppercase tracking-wider">
                  <th className="p-5 font-black">Product</th>
                  <th className="p-5 font-black">Category</th>
                  <th className="p-5 font-black">Retail Price</th>
                  <th className="p-5 font-black">Stock</th>
                  <th className="p-5 font-black text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-slate-50">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-orange-50 transition-colors">
                    <td className="p-5 text-black font-bold text-lg">{item.product_name}</td>
                    <td className="p-5 text-slate-600 font-medium">{item.category}</td>
                    <td className="p-5">
                      <div className="text-lg font-black text-green-600">{item.price_rwf.toLocaleString()} RWF</div>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <button onClick={() => handleStockChange(item.id, -1)} className="w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-black font-black flex items-center justify-center transition cursor-pointer">-</button>
                        <span className={`font-black text-xl w-8 text-center ${item.stock_level === 0 ? 'text-red-600' : 'text-black'}`}>
                          {item.stock_level}
                        </span>
                        <button onClick={() => handleStockChange(item.id, 1)} className="w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-black font-black flex items-center justify-center transition cursor-pointer">+</button>
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-white hover:bg-red-600 px-4 py-2 rounded-lg font-bold transition cursor-pointer">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}