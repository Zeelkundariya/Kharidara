"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { getProductDisplayImage } from "@/lib/category-images";
import type { Product } from "@/types/product";

export default function AddToCartButton({
  product,
  quantity = 1,
  className = "",
}: {
  product: Product;
  quantity?: number;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        brand: product.brand,
        imageUrl: getProductDisplayImage(product.category, product.imageUrl),
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
        added
          ? "bg-[#E0876A] text-[#24181B]"
          : "bg-[#4A1525] text-white hover:bg-[#380F1B]"
      } ${className}`}
    >
      {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}
