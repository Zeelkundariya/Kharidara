import Link from "next/link";

export default function ElectronicsCategoryPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <p className="text-sm text-slate-500">Categories / Electronics</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Electronics</h1>
      <p className="mt-2 text-slate-600">
        Audio gear, smartphones, laptops, and smart accessories.
      </p>

      <div className="mt-6">
        <Link
          href="/categories/electronics/mobile"
          className="inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Explore Mobile Devices
        </Link>
      </div>
    </div>
  );
}
