import Link from "next/link";
import { notFound } from "next/navigation";
import EditProductForm from "@/components/admin/EditProductForm";
import { findProductById } from "@/lib/services/product.service";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await findProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Edit Product</h1>
          <p className="mt-1 text-sm text-slate-600">
            Update details for product #{product.id}
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Back to Admin
        </Link>
      </div>

      <EditProductForm product={product} />
    </div>
  );
}
