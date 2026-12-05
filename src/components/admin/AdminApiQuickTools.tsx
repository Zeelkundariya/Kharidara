"use client";

import { useState } from "react";
import { formatINR } from "@/lib/currency";
import type { Product } from "@/types/product";

export default function AdminApiQuickTools({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const [items, setItems] = useState<Product[]>(initialProducts.slice(0, 5));
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleQuickRestock(product: Product) {
    setBusyId(product.id);
    setStatusMessage("");
    setErrorMessage("");
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock: product.stock + 5 }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Update failed.");
      }
      setItems((prev) =>
        prev.map((item) => (item.id === product.id ? data : item))
      );
      setStatusMessage(`Added +5 stock to "${data.name}" via PATCH API.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleQuickDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}" via API?`)) {
      return;
    }

    setBusyId(product.id);
    setStatusMessage("");
    setErrorMessage("");
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      if (!res.ok && res.status !== 204) {
        const data = await res.json();
        throw new Error(data.error || "Delete failed.");
      }
      setItems((prev) => prev.filter((item) => item.id !== product.id));
      setStatusMessage(`Deleted "${product.name}" via DELETE API.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">
        Quick Inventory API Tools
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        Uses PATCH and DELETE on /api/products/[id] with server validation.
      </p>

      {statusMessage ? (
        <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          {statusMessage}
        </p>
      ) : null}

      {errorMessage ? (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-800">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-4 divide-y divide-slate-200">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
          >
            <div>
              <p className="font-medium text-slate-900">{item.name}</p>
              <p className="text-xs text-slate-500">
                Stock: {item.stock} | Price: {formatINR(item.price)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={busyId === item.id}
                onClick={() => void handleQuickRestock(item)}
                className="rounded-md border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                +5 Stock (PATCH)
              </button>
              <button
                type="button"
                disabled={busyId === item.id}
                onClick={() => void handleQuickDelete(item)}
                className="rounded-md border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-60"
              >
                Delete (API)
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
