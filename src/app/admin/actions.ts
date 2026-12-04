"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminAccess } from "@/lib/auth/admin-guard";
import {
  createProduct,
  deleteProduct,
  findProductById,
  updateProduct,
} from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/product.schema";

export interface ProductActionState {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
}

function extractFormValues(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    price: String(formData.get("price") ?? ""),
    category: String(formData.get("category") ?? ""),
    subCategory: String(formData.get("subCategory") ?? "general"),
    brand: String(formData.get("brand") ?? "Kharidara"),
    stock: String(formData.get("stock") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? ""),
  };
}

function parseProductFormData(formData: FormData) {
  const rawValues = extractFormValues(formData);
  const parsed = productSchema.safeParse({
    name: rawValues.name,
    description: rawValues.description,
    price: Number(rawValues.price),
    category: rawValues.category,
    subCategory: rawValues.subCategory,
    brand: rawValues.brand,
    stock: Number(rawValues.stock),
    imageUrl: rawValues.imageUrl,
  });

  return { rawValues, parsed };
}

export async function createProductAction(
  _prevState: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  const auth = await requireAdminAccess();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.reason || "Unauthorized action.",
    };
  }

  const { rawValues, parsed } = parseProductFormData(formData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: rawValues,
    };
  }

  try {
    const created = await createProduct(parsed.data);
    revalidatePath("/products");
    revalidatePath("/admin");

    return {
      success: true,
      message: `Created "${created.name}" successfully.`,
    };
  } catch {
    return {
      success: false,
      message: "Could not save the product. Please try again.",
      values: rawValues,
    };
  }
}

export async function updateProductAction(
  id: string,
  _prevState: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  const auth = await requireAdminAccess();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.reason || "Unauthorized action.",
    };
  }

  const existing = await findProductById(id);
  if (!existing) {
    return {
      success: false,
      message: "Product not found or already deleted.",
    };
  }

  const { rawValues, parsed } = parseProductFormData(formData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: rawValues,
    };
  }

  try {
    await updateProduct(id, parsed.data);
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin");
  } catch {
    return {
      success: false,
      message: "Could not update the product. Please try again.",
      values: rawValues,
    };
  }

  redirect("/admin");
}

export async function deleteProductAction(id: string): Promise<void> {
  const auth = await requireAdminAccess();
  if (!auth.authorized) {
    throw new Error(auth.reason || "Unauthorized");
  }

  const deleted = await deleteProduct(id);
  if (!deleted) {
    redirect("/admin?error=not-found");
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin");
  redirect("/admin?status=deleted");
}
