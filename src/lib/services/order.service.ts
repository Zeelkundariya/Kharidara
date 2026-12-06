import { connectDB } from "@/lib/db/mongoose";
import { OrderModel } from "@/lib/db/models/Order";
import "@/lib/db/models/User";
import { findProductById } from "@/lib/services/product.service";
import type { OrderDTO, OrderItemDTO, ShippingAddressDTO } from "@/types/auth";

interface PopulatedUserRef {
  _id?: unknown;
  name?: string;
  email?: string;
}

interface RawOrderDoc {
  _id: unknown;
  userId: unknown;
  items?: OrderItemDTO[];
  shippingAddress?: ShippingAddressDTO;
  totalAmount: number;
  status: "pending" | "paid" | "shipped" | "delivered";
  createdAt?: Date;
}

function mapOrderDoc(doc: RawOrderDoc): OrderDTO {
  const populatedUser =
    doc.userId && typeof doc.userId === "object" && "email" in doc.userId
      ? (doc.userId as PopulatedUserRef)
      : null;

  return {
    id: String(doc._id),
    userId: populatedUser ? String(populatedUser._id) : String(doc.userId),
    customerName: populatedUser?.name || doc.shippingAddress?.fullName,
    customerEmail: populatedUser?.email || doc.shippingAddress?.email,
    items: (doc.items || []).map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    shippingAddress: doc.shippingAddress
      ? {
          fullName: doc.shippingAddress.fullName,
          email: doc.shippingAddress.email,
          phone: doc.shippingAddress.phone,
          addressLine: doc.shippingAddress.addressLine,
          city: doc.shippingAddress.city,
          postalCode: doc.shippingAddress.postalCode,
        }
      : undefined,
    totalAmount: doc.totalAmount,
    status: doc.status,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
  };
}

export async function getOrdersForUser(userId: string): Promise<OrderDTO[]> {
  await connectDB();
  const docs = await OrderModel.find({ userId }).sort({ createdAt: -1 }).lean();
  return docs.map((doc) => mapOrderDoc(doc as RawOrderDoc));
}

export async function getAllOrdersForAdmin(): Promise<OrderDTO[]> {
  await connectDB();
  const docs = await OrderModel.find({})
    .populate("userId", "name email")
    .sort({ createdAt: -1 })
    .lean();
  return docs.map((doc) => mapOrderDoc(doc as RawOrderDoc));
}

export async function createOrderForUser(params: {
  userId: string;
  items: { productId: string; quantity: number }[];
  shippingAddress: ShippingAddressDTO;
}): Promise<OrderDTO> {
  await connectDB();

  const resolvedItems: OrderItemDTO[] = [];
  let subtotal = 0;

  for (const item of params.items) {
    const product = await findProductById(item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found.`);
    }
    subtotal += product.price * item.quantity;
    resolvedItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    });
  }

  const shippingFee = subtotal > 0 && subtotal < 999 ? 79 : 0;
  const totalAmount = subtotal + shippingFee;

  const created = await OrderModel.create({
    userId: params.userId,
    items: resolvedItems,
    shippingAddress: params.shippingAddress,
    totalAmount,
    status: "pending",
  });

  return mapOrderDoc(created.toObject() as RawOrderDoc);
}

export async function updateOrderStatusByAdmin(
  orderId: string,
  status: "pending" | "paid" | "shipped" | "delivered"
): Promise<boolean> {
  await connectDB();
  const updated = await OrderModel.findByIdAndUpdate(
    orderId,
    { status },
    { returnDocument: "after" }
  );
  return Boolean(updated);
}
