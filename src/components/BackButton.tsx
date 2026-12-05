"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-sm font-semibold text-[#24181B] transition hover:border-[#4A1525] hover:text-[#4A1525]"
    >
      Go Back
    </button>
  );
}
