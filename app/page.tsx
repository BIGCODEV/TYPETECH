"use client";

import { useEffect, useState } from "react";
import { Storefront } from "./components/Storefront";
import { supabase } from "./lib/supabase"; 

export default function Home() {
  const [liveInventory, setLiveInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStoreData() {
      // Fetch from Supabase, only grabbing items in stock (> 0)
      const { data, error } = await supabase
        .from("inventory")
        .select("*")
        .gt("stock_level", 0);

      if (data) {
        const translatedData = data.map((item) => ({
          id: item.id,
          name: item.product_name,          
          category: item.category,
          retailPriceRWF: item.price_rwf,    
          description: item.description,
          stockLevel: item.stock_level,
          // Checks for dynamic multi-image arrays first, falls back to single image, or returns empty []
          imagePaths: item.images && item.images.length > 0 
            ? item.images 
            : (item.image_url ? [item.image_url] : []), 
        }));

        setLiveInventory(translatedData);
      } else if (error) {
        console.error("Error fetching live inventory:", error);
      }
      
      setLoading(false);
    }

    fetchStoreData();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-32 text-center">
        <div className="text-[#ff6600] font-black text-2xl animate-pulse tracking-widest uppercase">
          Loading TYPETECH Inventory...
        </div>
      </div>
    );
  }

  return <Storefront inventory={liveInventory} />;
}