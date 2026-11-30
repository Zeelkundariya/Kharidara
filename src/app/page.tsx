import Image from "next/image";
import HomeNav from "@/components/HomeNav";

const featuredHighlights = [
  {
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    price: "$129",
  },
  {
    name: "Minimalist Everyday Backpack",
    category: "Accessories",
    price: "$59",
  },
  {
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: "$149",
  },
];

export default function Home() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.svg"
              alt={`${storeName} logo`}
              width={44}
              height={44}
              priority
            />
            <span className="text-2xl font-bold tracking-tight">
              {storeName}
            </span>
          </div>
          <HomeNav />
        </div>

        <section className="mt-10 rounded-2xl bg-slate-900 px-8 py-12 text-white shadow-sm">
          <p className="text-sm font-medium uppercase tracking-wider text-sky-400">
            Online Storefront
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Welcome to {storeName}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Your everyday e-commerce destination for quality electronics, home
            essentials, and lifestyle products delivered right to your door.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-slate-900">
            Featured Products
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            A quick preview of popular items available in our catalog.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {featuredHighlights.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <span className="text-xs font-medium uppercase tracking-wide text-sky-600">
                  {item.category}
                </span>
                <h3 className="mt-2 font-semibold text-slate-900">
                  {item.name}
                </h3>
                <p className="mt-3 text-lg font-bold text-slate-800">
                  {item.price}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
