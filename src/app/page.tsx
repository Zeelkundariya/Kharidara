import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { getProductDisplayImage } from "@/lib/category-images";
import { formatINR } from "@/lib/currency";
import { listProducts } from "@/lib/services/product.service";

const categoryShowcase = [
  {
    slug: "electronics",
    title: "Electronics",
    subtitle: "boAt earbuds, Lava 5G & JioBook",
    image: "/images/products/boat-earbuds.jpg",
  },
  {
    slug: "fashion",
    title: "Indian Fashion",
    subtitle: "Fabindia kurtas, Biba & Woodland",
    image: "/images/products/fabindia-kurta.jpg",
  },
  {
    slug: "accessories",
    title: "Accessories",
    subtitle: "Safari backpacks & Fastrack eyewear",
    image: "/images/products/safari-backpack.jpg",
  },
  {
    slug: "home",
    title: "Home & Wellness",
    subtitle: "Milton copper bottles & daily craft",
    image: "/images/products/milton-copper-bottle.jpg",
  },
];

export default async function Home() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";
  const featuredProducts = await listProducts({ limit: 6 });

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="relative overflow-hidden rounded-3xl bg-[#4A1525] px-8 py-14 text-white shadow-sm sm:px-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E0876A]">
            <Image
              src="/images/logo.svg"
              alt={`${storeName} logo`}
              width={20}
              height={20}
              priority
            />
            <span>Welcome to {storeName}</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Everyday Essentials, Crafted with Elegance
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#FAF7F5]/85">
            Discover curated Indian brands across electronics, ethnic fashion,
            accessories, and home living—with instant cart checkout, Indian
            Rupee pricing, and real-time order tracking.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-[#E0876A] px-6 py-3 text-sm font-bold text-[#24181B] transition hover:bg-[#eb9b81]"
            >
              Shop Collection
            </Link>
            <Link
              href="/categories"
              className="rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#24181B]">
              Shop by Category
            </h2>
            <p className="mt-1 text-sm text-[#6E5D61]">
              Jump straight into your favorite department.
            </p>
          </div>
          <Link
            href="/categories"
            className="text-sm font-semibold text-[#4A1525] hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryShowcase.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#E8DFDC] bg-white p-4 transition hover:border-[#4A1525]"
            >
              <div className="overflow-hidden rounded-xl bg-[#FAF7F5]">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  width={320}
                  height={200}
                  className="h-32 w-full object-cover transition group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-bold text-[#24181B] group-hover:text-[#4A1525]">
                {cat.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#6E5D61]">{cat.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#24181B]">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-[#6E5D61]">
              Handpicked highlights ready to add to your cart.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#4A1525] hover:underline"
          >
            Explore all Indian products
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E8DFDC] bg-white p-5 transition hover:border-[#4A1525]"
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
                      className="h-40 w-full object-cover"
                    />
                  </div>
                </Link>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-[#FAF7F5] px-2.5 py-0.5 font-semibold uppercase tracking-wide text-[#4A1525]">
                    {product.category}
                  </span>
                  <span className="font-medium text-[#6E5D61]">
                    ★ {product.rating}
                  </span>
                </div>

                <Link
                  href={`/products/${product.id}`}
                  className="mt-2 block text-base font-bold text-[#24181B] hover:text-[#4A1525]"
                >
                  {product.name}
                </Link>
                <p className="mt-1 line-clamp-2 text-xs text-[#6E5D61]">
                  {product.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E8DFDC] pt-4">
                <span className="text-xl font-bold text-[#4A1525]">
                  {formatINR(product.price)}
                </span>
                <AddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
