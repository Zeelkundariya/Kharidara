import { Suspense } from "react";
import Link from "next/link";
import ProductCategoryLinks from "./ProductCategoryLinks";

const subCategories = [
  "earphone",
  "mobile",
  "laptop",
  "kurta",
  "ethnic",
  "shoes",
  "watch",
  "backpack",
  "sunglasses",
  "kitchen",
  "decor",
  "fitness",
  "yoga",
];

export default function ProductSidebar() {
  return (
    <section
      aria-label="Product categories"
      className="w-full rounded-2xl border border-[#E8DFDC] bg-white px-5 py-4 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6E5D61]">
            Categories
          </span>
          <Suspense
            fallback={
              <div className="flex gap-2 text-xs text-[#6E5D61]">
                Loading categories...
              </div>
            }
          >
            <ProductCategoryLinks />
          </Suspense>
        </div>

        <details className="group relative">
          <summary className="cursor-pointer list-none rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-1.5 text-xs font-semibold text-[#4A1525] transition hover:border-[#4A1525]">
            Subcategories ▾
          </summary>
          <div className="right-0 z-20 mt-2 flex w-72 flex-wrap gap-1.5 rounded-2xl border border-[#E8DFDC] bg-white p-3 shadow-md sm:absolute">
            {subCategories.map((sub) => (
              <Link
                key={sub}
                href={`/products?subCategory=${sub}`}
                className="rounded-lg border border-[#E8DFDC] bg-[#FAF7F5] px-2.5 py-1 text-xs font-medium capitalize text-[#24181B] transition hover:border-[#4A1525] hover:text-[#4A1525]"
              >
                {sub}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
