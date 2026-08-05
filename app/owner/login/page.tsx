"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OwnerLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function login() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/owner/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "Login failed");
      return;
    }

    router.push("/owner");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-zinc-900">Owner Login</h1>
      <p className="mt-2 text-sm text-zinc-600">
        This area is for TYPETECH workers/owner to manage orders.
      </p>

      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <label className="block">
          <span className="text-sm font-semibold text-zinc-800">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Enter owner password"
          />
        </label>

        {error ? (
          <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>
        ) : null}

        <button
          type="button"
          onClick={login}
          disabled={loading || password.trim().length === 0}
          className="mt-6 w-full rounded-md bg-[#ff6600] py-3 text-sm font-bold text-white transition hover:bg-[#e55a00] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </div>
    </main>
  );
}

