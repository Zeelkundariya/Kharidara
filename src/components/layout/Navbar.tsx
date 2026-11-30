import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Navbar() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.svg"
            alt={`${storeName} logo`}
            width={36}
            height={36}
            priority
          />
          <span className="text-xl font-bold tracking-tight text-slate-900">
            {storeName}
          </span>
        </Link>

        <NavLinks />
      </div>
    </header>
  );
}
