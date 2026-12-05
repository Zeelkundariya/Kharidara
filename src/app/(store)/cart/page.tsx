"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatINR } from "@/lib/currency";

export default function CartPage() {
  const { items, subtotal, totalItems, updateQuantity, removeItem, clearCart } =
    useCart();

  const shippingFee = subtotal > 0 && subtotal < 999 ? 79 : 0;
  const grandTotal = subtotal + shippingFee;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-2xl border border-[#E8DFDC] bg-white p-10 shadow-xs">
          <h1 className="text-3xl font-bold text-[#24181B]">
            Your Shopping Cart is Empty
          </h1>
          <p className="mt-2 text-sm text-[#6E5D61]">
            Explore our curated catalog and add items to begin checkout.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-xl bg-[#4A1525] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#380F1B]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#24181B]">Shopping Cart</h1>
          <p className="mt-1 text-sm text-[#6E5D61]">
            {totalItems} item(s) ready for checkout
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-xs font-semibold text-[#6E5D61] hover:border-[#4A1525] hover:text-[#4A1525]"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8DFDC] bg-white p-5 shadow-xs"
            >
              <div className="flex items-center gap-4">
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E8DFDC] bg-[#FAF7F5]">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={96}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#E0876A]">
                    {item.category} · {item.brand}
                  </span>
                  <Link
                    href={`/products/${item.productId}`}
                    className="mt-0.5 block font-semibold text-[#24181B] hover:text-[#4A1525]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-bold text-[#4A1525]">
                    {formatINR(item.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-xl border border-[#E8DFDC] bg-[#FAF7F5]">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${item.name}`}
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity - 1)
                    }
                    className="px-3 py-1.5 text-sm font-bold text-[#24181B] hover:text-[#4A1525]"
                  >
                    -
                  </button>
                  <span className="px-2 text-sm font-semibold text-[#24181B]">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${item.name}`}
                    onClick={() =>
                      updateQuantity(item.productId, item.quantity + 1)
                    }
                    className="px-3 py-1.5 text-sm font-bold text-[#24181B] hover:text-[#4A1525]"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="rounded-xl border border-[#E8DFDC] px-3 py-1.5 text-xs font-medium text-[#6E5D61] hover:border-red-300 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-[#24181B]">Order Summary</h2>

          <dl className="mt-4 space-y-3 border-b border-[#E8DFDC] pb-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#6E5D61]">Subtotal</dt>
              <dd className="font-semibold text-[#24181B]">
                {formatINR(subtotal)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6E5D61]">Shipping (Free over ₹999)</dt>
              <dd className="font-semibold text-[#24181B]">
                {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex justify-between text-base font-bold text-[#24181B]">
            <span>Total</span>
            <span className="text-[#4A1525]">{formatINR(grandTotal)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-xl bg-[#4A1525] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#380F1B]"
          >
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
