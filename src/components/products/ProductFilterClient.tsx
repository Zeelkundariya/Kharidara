"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { getProductDisplayImage } from "@/lib/category-images";
import { formatINR } from "@/lib/currency";
import type { Product } from "@/types/product";

interface ProductFilterClientProps {
  initialProducts: Product[];
}

export default function ProductFilterClient({
  initialProducts,
}: ProductFilterClientProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") || "";
  const urlSubCategory = searchParams.get("subCategory") || "";

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [loadingApi, setLoadingApi] = useState(false);
  const [apiError, setApiError] = useState("");

  const activeCategory = urlCategory || selectedCategory;

  const categories = useMemo(
    () => Array.from(new Set(initialProducts.map((p) => p.category))),
    [initialProducts]
  );

  async function syncFromApi(categoryFilter: string) {
    setLoadingApi(true);
    setApiError("");
    try {
      const query = new URLSearchParams({ limit: "48" });
      if (categoryFilter) {
        query.set("category", categoryFilter);
      }
      const res = await fetch(`/api/products?${query.toString()}`);
      if (!res.ok) {
        throw new Error("Could not load products from API.");
      }
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : "Failed to refresh products."
      );
    } finally {
      setLoadingApi(false);
    }
  }

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = activeCategory
        ? product.category.toLowerCase() === activeCategory.toLowerCase()
        : true;
      const matchesSub = urlSubCategory
        ? product.subCategory.toLowerCase() === urlSubCategory.toLowerCase()
        : true;
      const matchesSearch = term
        ? product.name.toLowerCase().includes(term) ||
          product.brand.toLowerCase().includes(term)
        : true;

      return matchesCategory && matchesSub && matchesSearch;
    });
  }, [products, activeCategory, urlSubCategory, searchTerm]);

  return (
    <div>
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#E8DFDC] bg-white p-4 shadow-xs sm:flex-row sm:items-center">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products or brands..."
          aria-label="Search products"
          className="w-full rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-2 text-sm text-[#24181B] outline-none focus:border-[#4A1525] sm:flex-1"
        />

        <select
          value={activeCategory}
          onChange={(e) => {
            const nextCat = e.target.value;
            setSelectedCategory(nextCat);
            void syncFromApi(nextCat);
          }}
          aria-label="Filter by category"
          className="rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-2 text-sm capitalize text-[#24181B] outline-none focus:border-[#4A1525] sm:w-48"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => void syncFromApi(activeCategory)}
          disabled={loadingApi}
          className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-sm font-semibold text-[#4A1525] transition hover:border-[#4A1525] disabled:opacity-60"
        >
          {loadingApi ? "Syncing..." : "Refresh"}
        </button>
      </div>

      {apiError ? (
        <p role="alert" className="mt-3 text-xs text-red-700">
          {apiError}
        </p>
      ) : null}

      <p className="mt-4 text-xs text-[#6E5D61]">
        Showing {filteredProducts.length} of {products.length} loaded products
      </p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E8DFDC] bg-white p-4 shadow-xs transition hover:border-[#4A1525]"
          >
            <div>
              <Link href={`/products/${product.id}`} className="block">
                <div className="overflow-hidden rounded-xl bg-[#FAF7F5]">
                  <Image
                    src={getProductDisplayImage(
                      product.category,
                      product.imageUrl
                    )}
                    alt={product.name}
                    width={320}
                    height={200}
                    className="h-36 w-full object-cover"
                  />
                </div>
              </Link>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#FAF7F5] px-2.5 py-0.5 font-semibold uppercase text-[#4A1525]">
                  {product.category}
                </span>
                <span className="text-[#6E5D61]">{product.brand}</span>
              </div>

              <Link
                href={`/products/${product.id}`}
                className="mt-2 block font-bold text-[#24181B] hover:text-[#4A1525]"
              >
                {product.name}
              </Link>
              <p className="mt-1 line-clamp-2 text-xs text-[#6E5D61]">
                {product.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E8DFDC] pt-3.5">
              <div>
                <span className="block text-lg font-bold text-[#4A1525]">
                  {formatINR(product.price)}
                </span>
                <span className="text-[11px] text-[#6E5D61]">
                  ★ {product.rating}/5
                </span>
              </div>
              <AddToCartButton product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
