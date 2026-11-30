import Link from "next/link";
import HomeNav from "@/components/HomeNav";

type ProductsPageProps = {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
  }>;
};

const sampleProducts = [
  { id: "101", name: "Wireless Headphones", category: "Electronics" },
  { id: "102", name: "Smart Fitness Watch", category: "Electronics" },
  { id: "103", name: "Everyday Backpack", category: "Accessories" },
];

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || "None";
  const page = params.page || "1";
  const sort = params.sort || "default";

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6">
        <HomeNav />
      </div>
      <h1 className="text-3xl font-bold text-slate-900">Products</h1>
      <p className="mt-2 text-slate-600">
        Browse all products available at Kharidara.
      </p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Active URL Search Parameters
        </h2>
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">search</dt>
            <dd className="font-mono text-sm font-semibold text-slate-900">
              {search}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">page</dt>
            <dd className="font-mono text-sm font-semibold text-slate-900">
              {page}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">sort</dt>
            <dd className="font-mono text-sm font-semibold text-slate-900">
              {sort}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {sampleProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400"
          >
            <span className="text-xs font-medium text-sky-600">
              {product.category}
            </span>
            <h3 className="mt-1 font-semibold text-slate-900">
              {product.name}
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              View product #{product.id}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
