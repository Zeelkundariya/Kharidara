import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import {
  createOrderForUser,
  getAllOrdersForAdmin,
  getOrdersForUser,
} from "@/lib/services/order.service";

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Your cart is empty."),
  shippingAddress: z.object({
    fullName: z.string().trim().min(2, "Full name is required"),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Valid email is required")
      .endsWith("@gmail.com", "Please enter a @gmail.com email"),
    phone: z.string().trim().min(7, "Phone number is required"),
    addressLine: z.string().trim().min(5, "Street address is required"),
    city: z.string().trim().min(2, "City is required"),
    postalCode: z.string().trim().min(4, "Postal code is required"),
  }),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  try {
    const orders =
      session.user.role === "ADMIN"
        ? await getAllOrdersForAdmin()
        : await getOrdersForUser(session.user.id);

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/orders failed:", error);
    return NextResponse.json(
      { error: "Unable to load orders." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Please sign in to place an order." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    const firstErr =
      Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
      "Please check your shipping details.";
    return NextResponse.json({ error: firstErr }, { status: 400 });
  }

  try {
    const order = await createOrderForUser({
      userId: session.user.id,
      items: parsed.data.items,
      shippingAddress: parsed.data.shippingAddress,
    });
    revalidatePath("/dashboard");
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders failed:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unable to place order.",
      },
      { status: 400 }
    );
  }
}
