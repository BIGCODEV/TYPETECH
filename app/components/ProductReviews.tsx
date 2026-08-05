"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

export function ProductReviews({ productId }: { productId: string }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch existing reviews when the component loads
  useEffect(() => {
    async function fetchReviews() {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("product_id", productId)
        .order("created_at", { ascending: false });
      
      if (data) setReviews(data);
    }
    fetchReviews();
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);

    const newReview = {
      product_id: productId,
      user_id: user.id,
      user_name: user.user_metadata?.full_name || "TYPETECH Customer",
      rating,
      comment,
    };

    const { error } = await supabase.from("reviews").insert([newReview]);

    if (!error) {
      setReviews([newReview, ...reviews]); // Add it to the screen instantly
      setComment("");
      setRating(5);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="mt-12 border-t border-zinc-200 pt-10">
      <h3 className="text-2xl font-bold text-zinc-900 mb-6">Customer Reviews</h3>

      {/* --- THE REVIEW FORM (Only shows if logged in) --- */}
      {user ? (
        <form onSubmit={handleSubmit} className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 mb-8">
          <h4 className="font-semibold text-zinc-900 mb-4">Write a Review</h4>
          
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl ${rating >= star ? "text-[#ff6600]" : "text-zinc-300"}`}
              >
                ★
              </button>
            ))}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            placeholder="What did you think about this product?"
            className="w-full rounded-md border border-zinc-300 p-3 outline-none focus:border-[#ff6600] focus:ring-1 focus:ring-[#ff6600] mb-4"
            rows={3}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#ff6600] text-white px-6 py-2 rounded-md font-bold hover:bg-[#e55a00] disabled:opacity-50"
          >
            {isSubmitting ? "Posting..." : "Post Review"}
          </button>
        </form>
      ) : (
        <div className="bg-zinc-50 p-4 rounded-lg mb-8 border border-zinc-200 text-sm text-zinc-600">
          Please <a href="/login" className="text-[#ff6600] font-bold hover:underline">log in</a> to write a review.
        </div>
      )}

      {/* --- THE REVIEWS LIST --- */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-zinc-500 italic">No reviews yet. Be the first to review this product!</p>
        ) : (
          reviews.map((rev, idx) => (
            <div key={idx} className="border-b border-zinc-100 pb-6 last:border-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-zinc-900">{rev.user_name}</span>
                <span className="text-[#ff6600] tracking-widest text-sm">
                  {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
                </span>
              </div>
              <p className="text-zinc-700">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}