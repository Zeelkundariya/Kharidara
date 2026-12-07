"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => void signOut({ callbackUrl: "/login" })}
      className="rounded-xl border border-[#E8DFDC] bg-white px-3.5 py-1.5 text-sm font-medium text-[#24181B] transition hover:border-[#4A1525] hover:text-[#4A1525]"
    >
      Sign Out
    </button>
  );
}
