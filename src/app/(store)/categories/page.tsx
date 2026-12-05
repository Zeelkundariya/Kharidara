import Image from "next/image";
import Link from "next/link";

const departments = [
  {
    name: "Electronics",
    href: "/products?category=electronics",
    detail: "boAt earbuds, Lava 5G phones & JioBook laptops",
    image: "/images/products/lava-mobile.jpg",
  },
  {
    name: "Fashion",
    href: "/products?category=fashion",
    detail: "Fabindia kurtas, Biba ethnic sets & Woodland footwear",
    image: "/images/products/biba-ethnic.jpg",
  },
  {
    name: "Accessories",
    href: "/products?category=accessories",
    detail: "Safari travel backpacks & Fastrack aviators",
    image: "/images/products/fastrack-sunglasses.jpg",
  },
  {
    name: "Home & Wellness",
    href: "/products?category=home",
    detail: "Milton pure copper hydration & home essentials",
    image: "/images/products/milton-copper-bottle.jpg",
  },
  {
    name: "Sports & Fitness",
    href: "/products?category=sports",
    detail: "Nivia match footballs & Boldfit cork yoga mats",
    image: "/images/products/boldfit-yogamat.jpg",
  },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#24181B]">Product Categories</h1>
      <p className="mt-2 text-sm text-[#6E5D61]">
        Explore departments across Kharidara or dive into nested electronics
        routes.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <Link
            key={dept.name}
            href={dept.href}
            className="rounded-2xl border border-[#E8DFDC] bg-white p-4 shadow-xs transition hover:border-[#4A1525]"
          >
            <div className="overflow-hidden rounded-xl bg-[#FAF7F5]">
              <Image
                src={dept.image}
                alt={dept.name}
                width={320}
                height={200}
                className="h-36 w-full object-cover"
              />
            </div>
            <h2 className="mt-3 text-lg font-bold text-[#24181B]">
              {dept.name}
            </h2>
            <p className="mt-1 text-xs text-[#6E5D61]">{dept.detail}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/categories/electronics"
          className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-sm font-medium text-[#4A1525] hover:border-[#4A1525]"
        >
          Electronics Landing
        </Link>
        <Link
          href="/categories/electronics/mobile"
          className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-sm font-medium text-[#4A1525] hover:border-[#4A1525]"
        >
          Electronics / Mobile
        </Link>
      </div>
    </div>
  );
}
