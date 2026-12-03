import { cookies, headers } from "next/headers";
import Link from "next/link";
import { getRenderTimestamp } from "@/lib/time";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const headerList = await headers();
  const cookieStore = await cookies();
  const userAgent = headerList.get("user-agent") || "Unknown browser";
  const allCookies = cookieStore.getAll();
  const requestTime = getRenderTimestamp();

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#24181B]">Account Overview</h1>
      <p className="mt-2 text-sm text-[#6E5D61]">
        Dynamically rendered session &amp; request status.
      </p>

      <div className="mt-6 space-y-4 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Request Timestamp
          </p>
          <p className="mt-1 font-mono text-sm text-[#24181B]">{requestTime}</p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            User-Agent Header
          </p>
          <p className="mt-1 break-all text-sm text-[#6E5D61]">{userAgent}</p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Active Cookies
          </p>
          <p className="mt-1 text-sm text-[#6E5D61]">
            {allCookies.length} cookie(s) present on this request
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/dashboard"
            className="inline-block rounded-xl bg-[#4A1525] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#380F1B]"
          >
            Open Profile &amp; Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
