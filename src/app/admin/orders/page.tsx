import Link from "next/link";
import { revalidatePath } from "next/cache";
import { requireAdminAccess } from "@/lib/auth/admin-guard";
import { formatINR } from "@/lib/currency";
import {
  getAllOrdersForAdmin,
  updateOrderStatusByAdmin,
} from "@/lib/services/order.service";
import type { OrderDTO } from "@/types/auth";

export const dynamic = "force-dynamic";

async function updateOrderStatusAction(orderId: string, formData: FormData) {
  "use server";
  const authResult = await requireAdminAccess();
  if (!authResult.authorized) {
    throw new Error(authResult.reason || "Unauthorized");
  }

  const nextStatus = String(formData.get("status") ?? "pending") as
    | "pending"
    | "paid"
    | "shipped"
    | "delivered";
  await updateOrderStatusByAdmin(orderId, nextStatus);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export default async function AdminOrdersPage() {
  const authResult = await requireAdminAccess();
  if (!authResult.authorized) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 text-red-700">
        {authResult.reason}
      </div>
    );
  }

  let orders: OrderDTO[] = [];
  let dbError = "";

  try {
    orders = await getAllOrdersForAdmin();
  } catch {
    dbError = "Connect MongoDB to manage customer orders.";
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#24181B]">
            All Customer Orders ({orders.length})
          </h1>
          <p className="mt-1 text-sm text-[#6E5D61]">
            Orders placed from any customer account appear here in real time.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2 text-sm font-semibold text-[#24181B] hover:border-[#4A1525]"
        >
          Back to Admin Dashboard
        </Link>
      </div>

      {dbError ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800">
          {dbError}
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E8DFDC] bg-white p-8 text-center text-sm text-[#6E5D61]">
          No customer orders have been placed yet.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => {
            const updateWithId = updateOrderStatusAction.bind(null, order.id);
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8DFDC] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[#6E5D61]">
                        Order #{order.id}
                      </span>
                      <span className="rounded-full bg-[#FAF7F5] px-2.5 py-0.5 text-xs font-semibold text-[#4A1525]">
                        {order.customerName || "Customer"} (
                        {order.customerEmail || order.userId})
                      </span>
                    </div>
                    {order.createdAt ? (
                      <p className="mt-1 text-xs text-[#6E5D61]">
                        Placed on {new Date(order.createdAt).toLocaleString()}
                      </p>
                    ) : null}
                  </div>

                  <form action={updateWithId} className="flex items-center gap-2">
                    <select
                      name="status"
                      defaultValue={order.status}
                      aria-label={`Order status for ${order.id}`}
                      className="rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3 py-1.5 text-sm capitalize text-[#24181B]"
                    >
                      <option value="pending">pending</option>
                      <option value="paid">paid</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                    </select>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#4A1525] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#380F1B]"
                    >
                      Update
                    </button>
                  </form>
                </div>

                <ul className="mt-3 space-y-1.5 text-sm text-[#24181B]">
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

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DFDC] pt-3 text-xs">
                  <span className="text-[#6E5D61]">
                    {order.shippingAddress
                      ? `Deliver to: ${order.shippingAddress.fullName}, ${order.shippingAddress.addressLine}, ${order.shippingAddress.city} - ${order.shippingAddress.postalCode} (${order.shippingAddress.phone})`
                      : "No shipping address recorded"}
                  </span>
                  <span className="text-base font-bold text-[#4A1525]">
                    Total: {formatINR(order.totalAmount)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
