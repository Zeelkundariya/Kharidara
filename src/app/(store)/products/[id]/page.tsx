import BackButton from "@/components/BackButton";
import { dummyProducts } from "@/data/products";

type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = dummyProducts.find((item) => item.id === id);

  return (
    <div>
      <div className="mb-4">
        <BackButton />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        {product ? (
          <>
            <span className="text-xs font-semibold uppercase tracking-wide text-sky-600">
              {product.category} / {product.subCategory}
            </span>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Brand: {product.brand} | Rating: {product.rating}/5 | Stock:{" "}
              {product.stock}
            </p>
            <p className="mt-4 text-slate-700">{product.description}</p>
            <p className="mt-6 text-2xl font-bold text-slate-900">
              ${product.price}
            </p>

            <div className="mt-6">
              <h2 className="text-sm font-semibold text-slate-700">
                Available Variants
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <span
                    key={variant.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
                  >
                    {variant.color}
                    {variant.size ? ` (${variant.size})` : ""} — ${variant.price}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-slate-900">
              Product ID: {id}
            </h1>
            <p className="mt-2 text-slate-600">
              No matching dummy product found for ID {id}.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
