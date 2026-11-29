type ShopCatchAllProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function ShopCatchAllPage({ params }: ShopCatchAllProps) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Shop Category Path</h1>
      <p className="mt-2 text-slate-600">
        Matched URL segments ({slug.length}):
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {slug.map((segment, index) => (
          <span
            key={`${segment}-${index}`}
            className="rounded-full bg-sky-100 px-3 py-1 font-mono text-sm text-sky-800"
          >
            {segment}
          </span>
        ))}
      </div>
    </div>
  );
}
