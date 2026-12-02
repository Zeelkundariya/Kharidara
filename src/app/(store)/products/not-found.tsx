import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>
      <p className="mt-2 text-sm text-slate-600">
        The product you requested does not exist or may have been removed.
      </p>
      <Link
        href="/products"
        className="mt-5 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Back to Products
      </Link>
    </div>
  );
}
