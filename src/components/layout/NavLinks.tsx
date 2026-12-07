"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import type { UserRole } from "@/types/auth";

export default function NavLinks({
  isSignedIn,
  role,
}: {
  isSignedIn: boolean;
  role?: UserRole;
}) {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/contact", label: "Contact" },
    ...(isSignedIn ? [{ href: "/dashboard", label: "Profile" }] : []),
    ...(isSignedIn && role === "ADMIN"
      ? [{ href: "/admin", label: "Admin" }]
      : []),
  ];

  return (
    <nav className="flex flex-wrap items-center gap-1.5">
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
              isActive
                ? "bg-[#4A1525] text-white"
                : "text-[#6E5D61] hover:bg-[#FAF7F5] hover:text-[#24181B]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}

      <Link
        href="/cart"
        className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
          pathname.startsWith("/cart") || pathname.startsWith("/checkout")
            ? "bg-[#4A1525] text-white"
            : "border border-[#E8DFDC] bg-[#FAF7F5] text-[#24181B] hover:border-[#4A1525]"
        }`}
      >
        <span>Cart</span>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E0876A] px-1.5 text-xs font-bold text-[#24181B]">
          {totalItems}
        </span>
      </Link>
    </nav>
  );
}
