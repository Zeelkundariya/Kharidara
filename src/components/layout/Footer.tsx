import Link from "next/link";

export default function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";

  return (
    <footer className="mt-16 border-t border-[#E8DFDC] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#6E5D61] sm:flex-row">
        <div>
          <p className="font-bold text-[#4A1525]">
            {storeName} &copy; {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="mt-0.5 text-xs text-[#6E5D61]">
            Curated quality electronics, fashion, accessories &amp; home goods.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-medium">
          <Link href="/products" className="hover:text-[#4A1525]">
            Products
          </Link>
          <Link href="/categories" className="hover:text-[#4A1525]">
            Categories
          </Link>
          <Link href="/cart" className="hover:text-[#4A1525]">
            Cart
          </Link>
          <Link href="/about" className="hover:text-[#4A1525]">
            About
          </Link>
          <Link href="/contact" className="hover:text-[#4A1525]">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-[#4A1525]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
