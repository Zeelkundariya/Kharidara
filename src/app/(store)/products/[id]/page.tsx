import BackButton from "@/components/BackButton";

type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <span className="text-xs font-semibold uppercase tracking-wide text-sky-600">
          Product Details
        </span>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Product ID: {id}
        </h1>
        <p className="mt-3 text-slate-600">
          You are viewing the dynamic product page for item{" "}
          <span className="font-mono font-semibold text-slate-900">{id}</span>.
        </p>
      </div>
    </div>
  );
}
