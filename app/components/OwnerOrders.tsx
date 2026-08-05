"use client";

import { useEffect, useMemo, useState } from "react";
import type { Order } from "../lib/orders";
import { formatRwf } from "../lib/format-rwf";

type ApiResponse = { orders: Order[] };

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export function OwnerOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/orders", { cache: "no-store" });
    setLoading(false);
    if (!res.ok) {
      setError("Could not load orders (login required).");
      return;
    }
    const data = (await res.json()) as ApiResponse;
    setOrders(data.orders ?? []);
  }

  async function patchOrder(orderId: string, patch: Partial<Order>) {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        orderId,
        paymentStatus: patch.paymentStatus,
        fulfillmentStatus: patch.fulfillmentStatus,
      }),
    });
    if (res.ok) {
      await load();
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const stats = useMemo(() => {
    const pending = orders.filter((o) => o.paymentStatus !== "paid").length;
    const paid = orders.filter((o) => o.paymentStatus === "paid").length;
    return { total: orders.length, pending, paid };
  }, [orders]);

  if (loading) {
    return <p className="text-sm text-zinc-500">Loading orders…</p>;
  }

  if (error) {
    return <p className="text-sm font-semibold text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Total orders
          </p>
          <p className="mt-2 text-2xl font-bold text-zinc-900">{stats.total}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Pending payment
          </p>
          <p className="mt-2 text-2xl font-bold text-zinc-900">
            {stats.pending}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Paid
          </p>
          <p className="mt-2 text-2xl font-bold text-zinc-900">{stats.paid}</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
          No orders yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-600">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Fulfillment</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {orders.map((o) => (
                  <tr key={o.orderId} className="align-top">
                    <td className="px-4 py-3 font-semibold text-zinc-900">
                      {o.orderId}
                      <div className="mt-1 text-xs text-zinc-500">
                        Ref: {o.paymentReference} · Payee: {o.payeeCode}
                      </div>
                      <div className="mt-2 text-xs text-zinc-500">
                        {o.lines.slice(0, 2).map((l) => l.name).join(", ")}
                        {o.lines.length > 2 ? "…" : ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-zinc-700">
                      {formatDate(o.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-zinc-700">
                      <div className="font-medium text-zinc-900">
                        {o.delivery.fullName}
                      </div>
                      <div className="text-xs text-zinc-500">{o.delivery.phone}</div>
                      <div className="mt-1 text-xs text-zinc-500">
                        {o.delivery.addressLine}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-zinc-900">
                      {formatRwf(o.totalRWF)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          o.paymentStatus === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : o.paymentStatus === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        {o.paymentStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
                        {o.fulfillmentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            patchOrder(o.orderId, { paymentStatus: "paid" })
                          }
                          className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          Mark paid
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            patchOrder(o.orderId, { fulfillmentStatus: "processing" })
                          }
                          className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-zinc-800"
                        >
                          Processing
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            patchOrder(o.orderId, { fulfillmentStatus: "delivered" })
                          }
                          className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          Delivered
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={load}
        className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-200 hover:bg-zinc-50"
      >
        Refresh
      </button>
    </div>
  );
}

