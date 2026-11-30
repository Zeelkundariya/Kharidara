import Link from "next/link";

export default function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-600 sm:flex-row">
        <p className="font-medium text-slate-900">
          {storeName} &copy; {new Date().getFullYear()} All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/products" className="hover:text-slate-900">
            Products
          </Link>
          <Link href="/categories" className="hover:text-slate-900">
            Categories
          </Link>
          <Link href="/contact" className="hover:text-slate-900">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-slate-900">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
