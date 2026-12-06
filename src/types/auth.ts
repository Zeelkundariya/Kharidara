export type UserRole = "USER" | "ADMIN";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface OrderItemDTO {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ShippingAddressDTO {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
}

export interface OrderDTO {
  id: string;
  userId: string;
  customerName?: string;
  customerEmail?: string;
  items: OrderItemDTO[];
  shippingAddress?: ShippingAddressDTO;
  totalAmount: number;
  status: "pending" | "paid" | "shipped" | "delivered";
  createdAt: string;
}
