import Link from "next/link";
import {
  productBrands,
  productCategories,
  productSubCategories,
} from "@/data/products";

export default function ProductSidebar() {
  return (
    <aside className="w-full shrink-0 space-y-6 rounded-xl border border-slate-200 bg-white p-5 md:w-64">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Categories
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-sm">
          <li>
            <Link
              href="/products"
              className="block rounded-md px-2 py-1 text-slate-700 hover:bg-slate-100"
            >
              All Products
            </Link>
          </li>
          {productCategories.map((category) => (
            <li key={category}>
              <Link
                href={`/products?category=${category}`}
                className="block rounded-md px-2 py-1 capitalize text-slate-700 hover:bg-slate-100"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Subcategories
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-sm">
          {productSubCategories.map((sub) => (
            <li key={sub}>
              <Link
                href={`/products?subCategory=${sub}`}
                className="block rounded-md px-2 py-1 capitalize text-slate-700 hover:bg-slate-100"
              >
                {sub}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Brands
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-sm">
          {productBrands.map((brand) => (
            <li key={brand} className="px-2 py-1 text-slate-600">
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
