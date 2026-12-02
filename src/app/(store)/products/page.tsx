import { Suspense } from "react";
import ProductFilterClient from "@/components/products/ProductFilterClient";
import { listProducts } from "@/lib/services/product.service";
import { getRenderTimestamp } from "@/lib/time";

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await listProducts({ limit: 48 });
  const generatedAt = getRenderTimestamp();

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold text-[#24181B]">All Products</h1>
          <p className="mt-1 text-sm text-[#6E5D61]">
            {products.length} curated Indian products · Prices in INR (₹)
          </p>
        </div>
        <span className="text-xs text-[#6E5D61]">
          Snapshot: {generatedAt}
        </span>
      </div>

      <Suspense
        fallback={
          <div className="mt-6 text-sm text-[#6E5D61]">
            Loading filter controls...
          </div>
        }
      >
        <ProductFilterClient initialProducts={products} />
      </Suspense>
    </div>
  );
}
