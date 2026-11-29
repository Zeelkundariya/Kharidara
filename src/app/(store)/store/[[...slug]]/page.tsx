type StoreOptionalCatchAllProps = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function StoreOptionalPage({
  params,
}: StoreOptionalCatchAllProps) {
  const { slug } = await params;
  const hasSegments = Boolean(slug && slug.length > 0);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Kharidara Storefront</h1>
      {hasSegments ? (
        <div className="mt-4">
          <p className="text-slate-600">
            Browsing nested store path:{" "}
            <span className="font-mono font-semibold text-slate-900">
              {slug?.join(" / ")}
            </span>
          </p>
        </div>
      ) : (
        <p className="mt-4 text-slate-600">
          Showing the main store overview (no extra path segments provided).
        </p>
      )}
    </div>
  );
}
