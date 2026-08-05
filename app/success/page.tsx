import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center">
      <div className="rounded-full bg-green-100 p-4 mb-6">
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-4xl font-black text-zinc-900 mb-4 uppercase tracking-tight">
        Order Received!
      </h1>
      <p className="text-lg text-zinc-600 mb-8 max-w-md">
        Thank you for shopping with TYPETECH. We have received your order and will contact you shortly for delivery.
      </p>
      <Link
        href="/"
        className="rounded-md bg-[#ff6600] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#e55a00] shadow-md"
      >
        Return to Store
      </Link>
    </main>
  );
}