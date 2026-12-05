import { auth } from "@/auth";
import CheckoutClient from "@/components/cart/CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const session = await auth();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#24181B]">Checkout</h1>
      <p className="mt-1 mb-8 text-sm text-[#6E5D61]">
        Review your items and enter your delivery details.
      </p>

      <CheckoutClient user={session?.user ?? null} />
    </div>
  );
}
