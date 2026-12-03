"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const categories = ["electronics", "fashion", "accessories", "home", "sports"];

export default function ProductCategoryLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category")?.toLowerCase() || "";
  const activeSubCategory =
    searchParams.get("subCategory")?.toLowerCase() || "";

  const isAllActive =
    pathname === "/products" && !activeCategory && !activeSubCategory;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href="/products"
        className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition ${
          isAllActive
            ? "bg-[#4A1525] text-white"
            : "border border-[#E8DFDC] bg-[#FAF7F5] text-[#24181B] hover:border-[#4A1525] hover:text-[#4A1525]"
        }`}
      >
        All Products
      </Link>

      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <Link
            key={category}
            href={`/products?category=${category}`}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold capitalize transition ${
              isActive
                ? "bg-[#4A1525] text-white"
                : "border border-[#E8DFDC] bg-[#FAF7F5] text-[#24181B] hover:border-[#4A1525] hover:text-[#4A1525]"
            }`}
          >
            {category}
          </Link>
        );
      })}
    </div>
  );
}
