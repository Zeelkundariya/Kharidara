import Link from "next/link";

const categories = ["electronics", "fashion", "accessories", "home", "sports"];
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
const brands = [
  "boAt",
  "Lava",
  "JioBook",
  "Zebronics",
  "Fabindia",
  "Biba",
  "Manyavar",
  "Woodland",
  "Bata",
  "Noise",
  "Titan",
  "Safari",
  "Fastrack",
  "Milton",
  "Prestige",
  "JaipurCraft",
  "Nivia",
  "Boldfit",
  "Strauss",
];

export default function ProductSidebar() {
  return (
    <aside className="w-full shrink-0 space-y-6 rounded-2xl border border-[#E8DFDC] bg-white p-5 shadow-xs md:w-64">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6E5D61]">
          Categories
        </h2>
        <ul className="mt-2.5 space-y-1 text-sm">
          <li>
            <Link
              href="/products"
              className="block rounded-lg px-2.5 py-1.5 font-medium text-[#24181B] transition hover:bg-[#FAF7F5] hover:text-[#4A1525]"
            >
              All Products
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category}>
              <Link
                href={`/products?category=${category}`}
                className="block rounded-lg px-2.5 py-1.5 capitalize text-[#24181B] transition hover:bg-[#FAF7F5] hover:text-[#4A1525]"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E8DFDC] pt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6E5D61]">
          Subcategories
        </h2>
        <ul className="mt-2.5 space-y-1 text-sm">
          {subCategories.map((sub) => (
            <li key={sub}>
              <Link
                href={`/products?subCategory=${sub}`}
                className="block rounded-lg px-2.5 py-1.5 capitalize text-[#24181B] transition hover:bg-[#FAF7F5] hover:text-[#4A1525]"
              >
                {sub}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E8DFDC] pt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#6E5D61]">
          Indian Brands
        </h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
          {brands.map((brand) => (
            <li
              key={brand}
              className="rounded-full border border-[#E8DFDC] bg-[#FAF7F5] px-2.5 py-1 text-[#6E5D61]"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
