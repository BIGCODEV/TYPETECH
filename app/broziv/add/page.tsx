"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

export default function AddProduct() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    product_name: "",
    category: "Chargers",
    price_rwf: "",
    stock_level: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = null;

    // 1. Upload the Image to Supabase Storage (if the user selected one)
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`; // Create a unique file name
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);

      if (uploadError) {
        alert("Error uploading image! Make sure your bucket is named 'product-images' and is Public.");
        console.error(uploadError);
        setLoading(false);
        return; // Stop saving if the image fails
      }

      // Get the live public URL for the image
      const { data: publicUrlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);
        
      imageUrl = publicUrlData.publicUrl;
    }

    // 2. Save everything (including the new image URL) to the database
    const { error } = await supabase.from("inventory").insert([
      {
        product_name: formData.product_name,
        category: formData.category,
        price_rwf: Number(formData.price_rwf),
        stock_level: Number(formData.stock_level),
        description: formData.description,
        image_url: imageUrl, // <-- Saving the link!
      },
    ]);

    if (error) {
      alert("Error adding product!");
      console.error(error);
      setLoading(false);
    } else {
      router.push("/broziv");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-10 font-sans">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-black text-black">Add New Product</h1>
          <Link href="/broziv" className="text-slate-500 hover:text-orange-600 font-bold transition">
            Cancel
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* NEW FILE UPLOAD FIELD */}
            <div className="p-4 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Product Photo</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setImageFile(e.target.files[0]);
                  }
                }}
                className="w-full text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Product Name</label>
              <input 
                required 
                type="text" 
                className="w-full border-2 border-slate-200 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition text-black"
                placeholder="e.g., Anker 20W Fast Charger"
                value={formData.product_name}
                onChange={(e) => setFormData({...formData, product_name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Category</label>
                <select 
                  className="w-full border-2 border-slate-200 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition text-black"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option>Chargers</option>
                  <option>Audio</option>
                  <option>Peripherals</option>
                  <option>Cases</option>
                  <option>Screens</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Stock Level</label>
                <input 
                  required 
                  type="number" 
                  min="0"
                  className="w-full border-2 border-slate-200 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition text-black"
                  value={formData.stock_level}
                  onChange={(e) => setFormData({...formData, stock_level: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Retail Price (RWF)</label>
              <input 
                required 
                type="number" 
                min="0"
                className="w-full border-2 border-slate-200 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition text-black"
                placeholder="e.g., 15000"
                value={formData.price_rwf}
                onChange={(e) => setFormData({...formData, price_rwf: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">Description</label>
              <textarea 
                rows={3}
                className="w-full border-2 border-slate-200 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition text-black"
                placeholder="Brief details about the product..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#ff6600] hover:bg-[#e55a00] text-white font-black py-4 rounded-lg shadow-lg transition disabled:opacity-50"
            >
              {loading ? "Uploading & Saving..." : "Save Product"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}