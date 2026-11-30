import Link from "next/link";
import HomeNav from "@/components/HomeNav";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-6">
        <HomeNav />
      </div>
      <h1 className="text-3xl font-bold text-slate-900">Product Categories</h1>
      <p className="mt-2 text-slate-600">
        Explore product departments across Kharidara.
      </p>

      <div className="mt-6 flex flex-wrap gap-4">
        <Link
          href="/categories/electronics"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-sky-400"
        >
          Electronics
        </Link>
        <Link
          href="/categories/electronics/mobile"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-sky-400"
        >
          Electronics / Mobile
        </Link>
      </div>
    </div>
  );
}
