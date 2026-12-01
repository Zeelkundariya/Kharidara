import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Product name must be at least 3 characters")
    .max(120, "Product name must be under 120 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be under 1000 characters"),
  price: z
    .number({ error: "Price must be a valid number" })
    .positive("Price must be greater than 0"),
  category: z
    .string()
    .trim()
    .min(2, "Category is required"),
  subCategory: z
    .string()
    .trim()
    .min(2, "Subcategory is required"),
  brand: z
    .string()
    .trim()
    .min(2, "Brand is required"),
  stock: z
    .number({ error: "Stock must be a valid number" })
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Image URL is required")
    .refine(
      (val) => val.startsWith("/") || val.startsWith("http://") || val.startsWith("https://"),
      "Image URL must start with /, http://, or https://"
    ),
});

export const productPatchSchema = productSchema.partial();

export type ProductInput = z.infer<typeof productSchema>;
export type ProductPatchInput = z.infer<typeof productPatchSchema>;
