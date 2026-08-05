import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-zinc-900">Product not found</h1>
      <p className="mt-2 text-zinc-600">
        This item may have been removed or the link is incorrect.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-semibold text-[#ff6600] hover:text-[#c2410c]"
      >
        ← Back to Store
      </Link>
    </div>
  );
}
