import Link from "next/link";
import { dummyProducts } from "@/data/products";

type ProductsPageProps = {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
    category?: string;
    subCategory?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search?.toLowerCase() || "";
  const category = params.category?.toLowerCase() || "";
  const subCategory = params.subCategory?.toLowerCase() || "";
  const page = params.page || "1";
  const sort = params.sort || "default";

  const filtered = dummyProducts.filter((product) => {
    const matchCategory = category ? product.category === category : true;
    const matchSub = subCategory ? product.subCategory === subCategory : true;
    const matchSearch = search
      ? product.name.toLowerCase().includes(search)
      : true;
    return matchCategory && matchSub && matchSearch;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900">Products</h1>
      <p className="mt-1 text-sm text-slate-600">
        Showing {filtered.length} products (Page {page}, Sort: {sort})
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-400"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium uppercase text-sky-600">
                {product.category}
              </span>
              <span>{product.brand}</span>
            </div>
            <h2 className="mt-2 font-semibold text-slate-900">
              {product.name}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs text-slate-600">
              {product.description}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-slate-900">
                ${product.price}
              </span>
              <span className="text-xs text-slate-500">
                Rating: {product.rating}/5
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
