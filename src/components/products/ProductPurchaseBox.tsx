"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { getProductDisplayImage } from "@/lib/category-images";
import { formatINR } from "@/lib/currency";
import type { Product } from "@/types/product";

export default function ProductPurchaseBox({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  );
  const activePrice = selectedVariant?.price ?? product.price;

  function addCurrentSelection() {
    addItem(
      {
        productId: product.id,
        name: selectedVariant
          ? `${product.name} (${selectedVariant.color})`
          : product.name,
        price: activePrice,
        category: product.category,
        brand: product.brand,
        imageUrl: getProductDisplayImage(product.category, product.imageUrl),
      },
      quantity
    );
  }

  function handleAddToCart() {
    addCurrentSelection();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleBuyNow() {
    addCurrentSelection();
    router.push("/checkout");
  }

  return (
    <div className="mt-6 space-y-5 border-t border-[#E8DFDC] pt-6">
      {product.variants.length > 0 ? (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Choose Variant
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariantId;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-[#4A1525] bg-[#4A1525] text-white"
                      : "border-[#E8DFDC] bg-[#FAF7F5] text-[#24181B] hover:border-[#4A1525]"
                  }`}
                >
                  {variant.color}
                  {variant.size ? ` (${variant.size})` : ""} —{" "}
                  {formatINR(variant.price)}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-xl border border-[#E8DFDC] bg-[#FAF7F5]">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3.5 py-2 text-sm font-bold text-[#24181B] hover:text-[#4A1525]"
          >
            -
          </button>
          <span className="px-3 text-sm font-semibold text-[#24181B]">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="px-3.5 py-2 text-sm font-bold text-[#24181B] hover:text-[#4A1525]"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`rounded-xl px-6 py-2.5 text-sm font-semibold transition ${
            added
              ? "bg-[#E0876A] text-[#24181B]"
              : "bg-[#4A1525] text-white hover:bg-[#380F1B]"
          }`}
        >
          {added
            ? "Added to Cart"
            : `Add to Cart — ${formatINR(activePrice * quantity)}`}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          className="rounded-xl border border-[#4A1525] bg-white px-5 py-2.5 text-sm font-semibold text-[#4A1525] transition hover:bg-[#FAF7F5]"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
