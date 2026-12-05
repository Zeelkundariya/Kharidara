"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { formatINR } from "@/lib/currency";

interface CheckoutClientProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  } | null;
}

export default function CheckoutClient({ user }: CheckoutClientProps) {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  const shippingFee = subtotal > 0 && subtotal < 999 ? 79 : 0;
  const grandTotal = subtotal + shippingFee;

  if (!user) {
    return (
      <div className="rounded-2xl border border-[#E8DFDC] bg-white p-8 text-center shadow-xs">
        <h2 className="text-xl font-bold text-[#24181B]">
          Sign In Required to Place Order
        </h2>
        <p className="mt-2 text-sm text-[#6E5D61]">
          Sign in with your <span className="font-medium">@gmail.com</span>{" "}
          account to save your order and view it in your profile.
        </p>
        <Link
          href="/login?callbackUrl=/checkout"
          className="mt-6 inline-block rounded-xl bg-[#4A1525] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#380F1B]"
        >
          Sign In with Gmail
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E8DFDC] bg-white p-8 text-center shadow-xs">
        <h2 className="text-xl font-bold text-[#24181B]">Your cart is empty</h2>
        <p className="mt-2 text-sm text-[#6E5D61]">
          Add products before checking out.
        </p>
        <Link
          href="/products"
          className="mt-5 inline-block rounded-xl bg-[#4A1525] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#380F1B]"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.endsWith("@gmail.com")) {
      setError("Please provide a valid @gmail.com email address.");
      return;
    }

    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
          shippingAddress: {
            fullName: fullName.trim(),
            email: cleanEmail,
            phone: phone.trim(),
            addressLine: addressLine.trim(),
            city: city.trim(),
            postalCode: postalCode.trim(),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place order.");
        return;
      }

      clearCart();
      router.push(`/dashboard?order=placed&orderId=${data.id}`);
      router.refresh();
    } catch {
      setError("Network error while placing order. Please try again.");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form
        onSubmit={handlePlaceOrder}
        className="space-y-4 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs lg:col-span-2"
      >
        <h2 className="text-xl font-bold text-[#24181B]">Shipping Details</h2>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-name"
              className="block text-sm font-medium text-[#24181B]"
            >
              Full Name
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-email"
              className="block text-sm font-medium text-[#24181B]"
            >
              Gmail Address
            </label>
            <input
              id="checkout-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yourname@gmail.com"
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-phone"
              className="block text-sm font-medium text-[#24181B]"
            >
              Phone Number
            </label>
            <input
              id="checkout-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-postal"
              className="block text-sm font-medium text-[#24181B]"
            >
              Postal Code
            </label>
            <input
              id="checkout-postal"
              type="text"
              required
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="380009"
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-address"
            className="block text-sm font-medium text-[#24181B]"
          >
            Street Address
          </label>
          <input
            id="checkout-address"
            type="text"
            required
            value={addressLine}
            onChange={(e) => setAddressLine(e.target.value)}
            placeholder="House no, Street, Area"
            className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
          />
        </div>

        <div>
          <label
            htmlFor="checkout-city"
            className="block text-sm font-medium text-[#24181B]"
          >
            City
          </label>
          <input
            id="checkout-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Ahmedabad"
            className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] px-3.5 py-2.5 text-sm outline-none focus:border-[#4A1525]"
          />
        </div>

        <button
          type="submit"
          disabled={placing}
          className="mt-2 w-full rounded-xl bg-[#4A1525] py-3 text-sm font-semibold text-white transition hover:bg-[#380F1B] disabled:opacity-60"
        >
          {placing
            ? "Placing Your Order..."
            : `Place Order (${formatINR(grandTotal)})`}
        </button>
      </form>

      <aside className="h-fit rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-[#24181B]">Order Summary</h2>
        <div className="mt-4 divide-y divide-[#E8DFDC]">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex justify-between py-2.5 text-sm"
            >
              <span className="pr-3 text-[#24181B]">
                {item.name} × {item.quantity}
              </span>
              <span className="font-semibold text-[#24181B]">
                {formatINR(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2 border-t border-[#E8DFDC] pt-4 text-sm">
          <div className="flex justify-between text-[#6E5D61]">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#6E5D61]">
            <span>Shipping (Free over ₹999)</span>
            <span>{shippingFee === 0 ? "Free" : formatINR(shippingFee)}</span>
          </div>
          <div className="flex justify-between pt-2 text-base font-bold text-[#24181B]">
            <span>Total</span>
            <span className="text-[#4A1525]">{formatINR(grandTotal)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
