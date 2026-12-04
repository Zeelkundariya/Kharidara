import Link from "next/link";
import AddProductForm from "@/components/admin/AddProductForm";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Add New Product</h1>
          <p className="mt-1 text-sm text-slate-600">
            Create a new item in the Kharidara catalog.
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Back to Admin
        </Link>
      </div>

      <AddProductForm />
    </div>
  );
}
