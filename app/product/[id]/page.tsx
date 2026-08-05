import { notFound } from "next/navigation";
import { ProductDetail } from "../../components/ProductDetail";
import { supabase } from "../../lib/supabase"; // Bringing in the live connection

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  // 1. Get the ID from the URL (e.g., /product/123 -> id is "123")
  const { id } = await params;
  
  // 2. Fetch the exact product matching this ID from Supabase
  const { data: item, error } = await supabase
    .from("inventory")
    .select("*")
    .eq("id", id)
    .single(); // .single() tells Supabase we only want the exact one match

  // 3. If it doesn't exist or there is an error, trigger the 404 Not Found page
  if (error || !item) {
    notFound();
  }

  // 4. Translate Supabase columns into what the ProductDetail component expects
  const translatedProduct = {
    id: item.id,
    name: item.product_name,           
    category: item.category,
    retailPriceRWF: item.price_rwf,    
    description: item.description,
    stockLevel: item.stock_level,
    imagePaths: item.image_url ? [item.image_url] : [], // Handling the photo!
  };

  // 5. Hand the translated, live data to the visual component
  return <ProductDetail product={translatedProduct} />;
}