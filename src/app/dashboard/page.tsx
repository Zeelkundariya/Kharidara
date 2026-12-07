import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ProfileEditor from "@/components/auth/ProfileEditor";
import SignOutButton from "@/components/auth/SignOutButton";
import { UserModel } from "@/lib/db/models/User";
import { connectDB } from "@/lib/db/mongoose";
import { formatINR } from "@/lib/currency";
import { getOrdersForUser } from "@/lib/services/order.service";
import type { OrderDTO } from "@/types/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; orderId?: string }>;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const query = await searchParams;
  let orders: OrderDTO[] = [];
  let dbError = "";
  let displayName = session.user.name || "Customer";
  let memberSince = "";

  try {
    await connectDB();
    const userDoc = await UserModel.findById(session.user.id).lean();
    if (userDoc?.name) {
      displayName = userDoc.name;
    }
    if (userDoc?.createdAt) {
      memberSince = new Date(userDoc.createdAt).toLocaleDateString();
    }
    orders = await getOrdersForUser(session.user.id);
  } catch {
    dbError = "Connect MongoDB to load your saved profile and orders.";
  }

  const totalSpent = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {query.order === "placed" ? (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900"
        >
          <span className="font-bold">Order placed successfully!</span>{" "}
          {query.orderId ? `Confirmation #${query.orderId}` : ""}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4A1525] text-lg font-bold text-[#FAF7F5]">
            {initials || "K"}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#24181B]">
              {displayName}
            </h1>
            <p className="text-sm text-[#6E5D61]">{session.user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/products"
            className="rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-4 py-2 text-sm font-semibold text-[#24181B] hover:border-[#4A1525]"
          >
            Continue Shopping
          </Link>
          {session.user.role === "ADMIN" ? (
            <Link
              href="/admin"
              className="rounded-xl bg-[#4A1525] px-4 py-2 text-sm font-semibold text-white hover:bg-[#380F1B]"
            >
              Admin Panel
            </Link>
          ) : null}
          <SignOutButton />
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E8DFDC] bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Account Role
          </p>
          <p className="mt-2 text-xl font-bold text-[#4A1525]">
            {session.user.role}
          </p>
          {memberSince ? (
            <p className="mt-1 text-xs text-[#6E5D61]">
              Member since {memberSince}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-[#E8DFDC] bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Total Orders
          </p>
          <p className="mt-2 text-xl font-bold text-[#24181B]">
            {orders.length}
          </p>
          <p className="mt-1 text-xs text-[#6E5D61]">Saved to your account</p>
        </div>

        <div className="rounded-2xl border border-[#E8DFDC] bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wide text-[#6E5D61]">
            Total Spent
          </p>
          <p className="mt-2 text-xl font-bold text-[#4A1525]">
            {formatINR(totalSpent)}
          </p>
          <p className="mt-1 text-xs text-[#6E5D61]">Across all orders</p>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-[#24181B]">Profile Settings</h2>
        <p className="mt-1 text-xs text-[#6E5D61]">
          Update your display name shown across your profile and orders.
        </p>
        <ProfileEditor initialName={displayName} />
      </section>

      <section className="mt-6 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-[#24181B]">Your Order History</h2>

        {dbError ? (
          <p className="mt-3 text-sm text-amber-700">{dbError}</p>
        ) : orders.length === 0 ? (
          <div className="mt-4 rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] p-6 text-center">
            <p className="text-sm text-[#6E5D61]">
              You have not placed any orders yet.
            </p>
            <Link
              href="/products"
              className="mt-3 inline-block rounded-xl bg-[#4A1525] px-4 py-2 text-xs font-semibold text-white hover:bg-[#380F1B]"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFDC] pb-3">
                  <div>
                    <p className="font-mono text-xs text-[#6E5D61]">
                      Order #{order.id}
                    </p>
                    {order.createdAt ? (
                      <p className="text-xs text-[#6E5D61]">
                        Placed on {new Date(order.createdAt).toLocaleString()}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#E0876A]/25 px-3 py-1 text-xs font-bold capitalize text-[#4A1525]">
                      {order.status}
                    </span>
                    <span className="text-base font-bold text-[#4A1525]">
                      {formatINR(order.totalAmount)}
                    </span>
                  </div>
                </div>

                <ul className="mt-3 space-y-1 text-sm text-[#24181B]">
                  {order.items.map((item, idx) => (
                    <li
                      key={`${order.id}-${item.productId}-${idx}`}
                      className="flex justify-between"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-[#6E5D61]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                {order.shippingAddress ? (
                  <p className="mt-3 border-t border-[#E8DFDC] pt-2.5 text-xs text-[#6E5D61]">
                    Ship to: {order.shippingAddress.fullName},{" "}
                    {order.shippingAddress.addressLine},{" "}
                    {order.shippingAddress.city} -{" "}
                    {order.shippingAddress.postalCode} (
                    {order.shippingAddress.phone})
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
