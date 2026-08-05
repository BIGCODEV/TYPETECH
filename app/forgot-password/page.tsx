"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    const result = await resetPassword(email);

    if (result.error) {
      setError(result.error.message);
    } else {
      setMessage("Success! Check your email for a link to reset your password.");
      setEmail(""); // clear the input
    }
    
    setIsLoading(false);
  };

  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center p-4 bg-zinc-50">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-zinc-200 p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tight mb-2">
            Reset Password
          </h1>
          <p className="text-zinc-500 font-medium text-sm">
            Enter your email address and we will send you a link to securely reset your password.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm mb-6 text-center border border-green-100 font-medium">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-zinc-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:border-[#ff6600] focus:ring-2 focus:ring-[#ff6600]/20 outline-none transition-all"
              placeholder="you@example.com"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#ff6600] hover:bg-[#e55a00] text-white font-bold py-3.5 rounded-xl uppercase tracking-wide transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-8 text-center text-zinc-600 text-sm border-t border-zinc-100 pt-6">
          Remembered your password?{" "}
          <Link href="/login" className="text-[#ff6600] font-bold hover:underline">
            Back to login
          </Link>
        </div>

      </div>
    </main>
  );
} 