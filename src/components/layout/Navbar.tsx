import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import SignOutButton from "@/components/auth/SignOutButton";
import NavLinks from "./NavLinks";

export default async function Navbar() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kharidara";
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E8DFDC] bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.svg"
            alt={`${storeName} logo`}
            width={38}
            height={38}
            priority
          />
          <div>
            <span className="block text-xl font-bold tracking-tight text-[#4A1525]">
              {storeName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-[#6E5D61]">
              Curated Storefront
            </span>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <NavLinks isSignedIn={Boolean(user)} role={user?.role} />
          {user ? (
            <div className="flex items-center gap-2.5 border-l border-[#E8DFDC] pl-3">
              <Link
                href="/dashboard"
                className="hidden text-xs font-medium text-[#6E5D61] hover:text-[#4A1525] sm:inline"
              >
                {user.name || user.email}
              </Link>
              <SignOutButton />
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-xl bg-[#4A1525] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#380F1B]"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
