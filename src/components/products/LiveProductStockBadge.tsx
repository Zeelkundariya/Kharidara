"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/product";

export default function LiveProductStockBadge({
  productId,
  initialStock,
}: {
  productId: string;
  initialStock: number;
}) {
  const [stock, setStock] = useState(initialStock);
  const [status, setStatus] = useState<"idle" | "loaded" | "error">("idle");

  useEffect(() => {
    let active = true;
    fetch(`/api/products/${productId}`)
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error("Missing"))
      )
      .then((data: Product) => {
        if (active) {
          setStock(data.stock);
          setStatus("loaded");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [productId]);

  return (
    <span className="inline-flex items-center rounded-full border border-[#E8DFDC] bg-[#FAF7F5] px-3 py-1 text-xs font-semibold text-[#4A1525]">
      In Stock: {stock}{" "}
      {status === "loaded"
        ? "· Live Verified"
        : status === "error"
          ? "· Cached"
          : ""}
    </span>
  );
}
