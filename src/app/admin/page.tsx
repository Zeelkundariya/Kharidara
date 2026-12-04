import Link from "next/link";
import AdminApiQuickTools from "@/components/admin/AdminApiQuickTools";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import { requireAdminAccess } from "@/lib/auth/admin-guard";
import { formatINR } from "@/lib/currency";
import { getAllOrdersForAdmin } from "@/lib/services/order.service";
import { listProducts } from "@/lib/services/product.service";
import type { OrderDTO } from "@/types/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; error?: string }>;
}) {
  const auth = await requireAdminAccess();

  if (!auth.authorized) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
          <h1 className="text-2xl font-bold text-red-900">Access Denied</h1>
          <p className="mt-2 text-sm text-red-700">
            {auth.reason || "You do not have permission to manage products."}
          </p>
        </div>
      </div>
    );
  }

  const query = await searchParams;
  const products = await listProducts({ limit: 25 });
  let recentOrders: OrderDTO[] = [];
  try {
    recentOrders = await getAllOrdersForAdmin();
  } catch {
    recentOrders = [];
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#24181B]">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#6E5D61]">
            Manage Kharidara catalog products and all customer orders.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/orders"
            className="rounded-xl border border-[#E8DFDC] bg-white px-4 py-2.5 text-sm font-semibold text-[#24181B] hover:border-[#4A1525]"
          >
            All Orders ({recentOrders.length})
          </Link>
          <Link
            href="/admin/products/new"
            className="rounded-xl bg-[#4A1525] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#380F1B]"
          >
            + Add Product
          </Link>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#24181B]">
            Recent Customer Orders ({recentOrders.length})
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-[#4A1525] hover:underline"
          >
            Manage all orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="mt-3 text-sm text-[#6E5D61]">
            No customer orders placed yet.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E8DFDC] text-xs uppercase text-[#6E5D61]">
                <tr>
                  <th className="py-2 pr-4">Customer</th>
                  <th className="py-2 pr-4">Items</th>
                  <th className="py-2 pr-4">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFDC]">
                {recentOrders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#24181B]">
                        {order.customerName || "Customer"}
                      </p>
                      <p className="text-xs text-[#6E5D61]">
                        {order.customerEmail || order.userId}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#24181B]">
                      {order.items
                        .map((i) => `${i.name} × ${i.quantity}`)
                        .join(", ")}
                    </td>
                    <td className="py-3 pr-4 font-bold text-[#4A1525]">
                      {formatINR(order.totalAmount)}
                    </td>
                    <td className="py-3">
                      <span className="rounded-full bg-[#FAF7F5] px-2.5 py-1 text-xs font-semibold capitalize text-[#4A1525]">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {query.status === "deleted" ? (
        <div
          role="status"
          className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Product deleted successfully.
        </div>
      ) : null}

      {query.error === "not-found" ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          That product no longer exists.
        </div>
      ) : null}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8DFDC] bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E8DFDC] bg-[#FAF7F5] text-xs uppercase text-[#6E5D61]">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8DFDC]">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3 font-mono text-xs text-[#6E5D61]">
                  {product.id}
                </td>
                <td className="px-4 py-3 font-medium text-[#24181B]">
                  {product.name}
                </td>
                <td className="px-4 py-3 capitalize text-[#6E5D61]">
                  {product.category}
                </td>
                <td className="px-4 py-3 font-bold text-[#4A1525]">
                  {formatINR(product.price)}
                </td>
                <td className="px-4 py-3 text-[#6E5D61]">{product.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="rounded-lg border border-[#E8DFDC] px-3 py-1.5 text-xs font-semibold text-[#24181B] hover:border-[#4A1525]"
                    >
                      Edit
                    </Link>
                    <DeleteProductButton id={product.id} name={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminApiQuickTools initialProducts={products} />
    </div>
  );
}
