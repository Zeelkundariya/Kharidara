import Image from "next/image";
import Link from "next/link";
import { getProductDisplayImage } from "@/lib/category-images";
import { formatINR } from "@/lib/currency";
import { listProducts } from "@/lib/services/product.service";

interface SlowProductHighlightsProps {
  category: string;
  currentId: string;
}

export default async function SlowProductHighlights({
  category,
  currentId,
}: SlowProductHighlightsProps) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const categoryProducts = await listProducts({ category, limit: 4 });
  const related = categoryProducts
    .filter((item) => item.id !== currentId)
    .slice(0, 3);

  return (
    <section className="mt-8 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
      <h2 className="text-lg font-bold capitalize text-[#24181B]">
        More in {category}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {related.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] p-4 transition hover:border-[#4A1525]"
          >
            <div className="overflow-hidden rounded-lg bg-white">
              <Image
                src={getProductDisplayImage(item.category, item.imageUrl)}
                alt={item.name}
                width={320}
                height={200}
                className="h-24 w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#6E5D61]">{item.brand}</p>
            <p className="mt-0.5 line-clamp-1 text-sm font-semibold text-[#24181B]">
              {item.name}
            </p>
            <p className="mt-1.5 font-bold text-[#4A1525]">
              {formatINR(item.price)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
