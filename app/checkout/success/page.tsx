"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatRwf } from "../../lib/format-rwf";

export default function SuccessPage() {
  const [receipt, setReceipt] = useState<any>(null);

  useEffect(() => {
    // Pull the receipt data we just saved during payment
    const saved = window.sessionStorage.getItem("typetech_receipt");
    if (saved) {
      setReceipt(JSON.parse(saved));
    }
  }, []);

  const handleDownloadPDF = () => {
    // Opens the browser's native Print/Save as PDF dialog
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 print:bg-white print:p-0 print:block">
      
      {/* The Printable Container */}
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-zinc-100 p-8 print:shadow-none print:border-none print:p-0 print:max-w-full">

        {/* Success Header (Hidden when printing to PDF) */}
        <div className="flex justify-center mb-4 print:hidden">
          <svg className="h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-black text-center text-zinc-900 uppercase tracking-tight mb-2 print:hidden">
          Order Successful!
        </h1>
        <p className="text-center text-zinc-500 mb-6 print:hidden">
          Your payment prompt has been sent to your phone.
        </p>

        {/* ========================================= */}
        {/* NEW: GUIDANCE MESSAGE (Hidden on PDF)       */}
        {/* ========================================= */}
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 mb-8 print:hidden text-left">
          <h2 className="font-bold text-zinc-900 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-[#ff6600]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What happens next?
          </h2>
          <ul className="space-y-3 text-sm text-zinc-700 font-medium">
            <li className="flex gap-2">
              <span className="text-[#ff6600] font-black">1.</span>
              We are packing your electronics and preparing them for our delivery riders.
            </li>
            <li className="flex gap-2">
              <span className="text-[#ff6600] font-black">2.</span>
              You can track your live delivery status and view past receipts at any time in your <b>My Orders</b> dashboard.
            </li>
          </ul>
        </div>

        {/* ========================================= */}
        {/* ACTUAL RECEIPT (Visible on screen AND PDF) */}
        {/* ========================================= */}
        <div className="border-t-2 border-dashed border-zinc-200 pt-6 print:border-none print:pt-0">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-black uppercase tracking-widest">TypeTech</h2>
            <p className="text-sm text-zinc-500 font-medium mt-1">Official Receipt</p>
          </div>

          {receipt && (
            <>
              <div className="flex justify-between text-sm text-zinc-600 mb-6 border-b border-zinc-100 pb-4">
                <div>
                  <p className="font-bold text-zinc-900">Order #{receipt.orderId}</p>
                  <p>{receipt.customer}</p>
                </div>
                <div className="text-right">
                  <p>{receipt.date}</p>
                  <p>Paid via MoMo</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {receipt.items.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-zinc-800 font-medium">{item.quantity}x {item.name}</span>
                    <span className="text-zinc-900 font-bold">{formatRwf(item.retailPriceRWF * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center border-t border-zinc-200 pt-4 mb-8">
                <span className="text-lg font-black text-zinc-900 uppercase">Total Paid</span>
                <span className="text-xl font-black text-black">{formatRwf(receipt.total)}</span>
              </div>
            </>
          )}
        </div>

        {/* Buttons (Hidden when printing to PDF) */}
        <div className="space-y-3 print:hidden">
          
          {/* NEW: TRACK ORDER BUTTON */}
          <Link
            href="/orders"
            className="block w-full text-center bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-4 rounded-xl text-lg uppercase tracking-wide transition-colors shadow-lg"
          >
            Track My Order
          </Link>

          <button
            onClick={handleDownloadPDF}
            className="w-full bg-[#ff6600] hover:bg-[#e55a00] text-white font-bold py-4 rounded-xl text-lg uppercase tracking-wide transition-colors shadow-lg"
          >
            Download PDF Receipt
          </button>
          
          <Link
            href="/"
            className="inline-block w-full text-center bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold py-4 rounded-xl text-lg uppercase tracking-wide transition-colors"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </main>
  );
}