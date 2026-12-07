import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import LiveProductStockBadge from "@/components/products/LiveProductStockBadge";
import ProductPurchaseBox from "@/components/products/ProductPurchaseBox";
import SlowProductHighlights from "@/components/products/SlowProductHighlights";
import { getProductDisplayImage } from "@/lib/category-images";
import { formatINR } from "@/lib/currency";
import { findProductById } from "@/lib/services/product.service";
import { getRenderTimestamp } from "@/lib/time";

export const revalidate = 60;

export function generateStaticParams() {
  return ["101", "102", "103", "104", "105", "106"].map((id) => ({ id }));
}

type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await findProductById(id);
  const generatedAt = getRenderTimestamp();

  if (!product) {
    notFound();
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <BackButton />
        <span className="text-xs text-[#6E5D61]">Snapshot: {generatedAt}</span>
      </div>

      <div className="grid gap-8 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[#E8DFDC] bg-[#FAF7F5]">
          <Image
            src={getProductDisplayImage(product.category, product.imageUrl)}
            alt={product.name}
            width={480}
            height={360}
            className="h-full min-h-64 w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#FAF7F5] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#4A1525]">
              {product.category} / {product.subCategory}
            </span>
            <h1 className="mt-3 text-3xl font-bold text-[#24181B]">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-[#6E5D61]">
              Brand: <span className="font-medium text-[#24181B]">{product.brand}</span> · Rating:{" "}
              <span className="font-semibold text-[#E0876A]">★ {product.rating}/5</span>
            </p>
            <div className="mt-3">
              <LiveProductStockBadge
                productId={product.id}
                initialStock={product.stock}
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#6E5D61]">
              {product.description}
            </p>

            <p className="mt-5 text-3xl font-bold text-[#4A1525]">
              {formatINR(product.price)}
            </p>
          </div>

          <ProductPurchaseBox product={product} />
        </div>
      </div>

      <Suspense
        fallback={
          <div className="mt-8 rounded-2xl border border-[#E8DFDC] bg-white p-6 text-sm text-[#6E5D61]">
            Loading related {product.category} items...
          </div>
        }
      >
        <SlowProductHighlights
          category={product.category}
          currentId={product.id}
        />
      </Suspense>
    </div>
  );
}
