import fs from "node:fs";
import path from "node:path";
import type { Product } from "@/types/product";
import type {
  ProductInput,
  ProductPatchInput,
} from "@/lib/validations/product.schema";

const dataFilePath = path.join(
  process.cwd(),
  "src",
  "data",
  "product.json"
);

let cachedProducts: Product[] | null = null;

function readStore(): Product[] {
  if (cachedProducts) {
    return cachedProducts;
  }

  const raw = fs.readFileSync(dataFilePath, "utf8");
  cachedProducts = JSON.parse(raw) as Product[];
  return cachedProducts;
}

function writeStore(products: Product[]): void {
  cachedProducts = products;
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), "utf8");
}

export async function listProducts(options?: {
  category?: string;
  limit?: number;
}): Promise<Product[]> {
  const all = readStore();
  let result = all;

  if (options?.category) {
    const target = options.category.toLowerCase();
    result = result.filter((p) => p.category.toLowerCase() === target);
  }

  if (options?.limit && options.limit > 0) {
    return result.slice(0, options.limit);
  }

  return result;
}

export async function findProductById(id: string): Promise<Product | null> {
  const all = readStore();
  return all.find((item) => item.id === id) ?? null;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const all = readStore();
  const nextId = String(Date.now());

  const newProduct: Product = {
    id: nextId,
    name: input.name,
    description: input.description,
    price: input.price,
    category: input.category.toLowerCase(),
    subCategory: input.subCategory.toLowerCase(),
    brand: input.brand,
    stock: input.stock,
    rating: 5,
    imageUrl: input.imageUrl,
    variants: [
      {
        id: `${nextId}-default`,
        color: "Default",
        price: input.price,
        stock: input.stock,
      },
    ],
  };

  writeStore([newProduct, ...all]);
  return newProduct;
}

export async function updateProduct(
  id: string,
  input: ProductInput | ProductPatchInput
): Promise<Product | null> {
  const all = readStore();
  const index = all.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const existing = all[index];
  const updated: Product = {
    ...existing,
    ...input,
    category: input.category
      ? input.category.toLowerCase()
      : existing.category,
    subCategory: input.subCategory
      ? input.subCategory.toLowerCase()
      : existing.subCategory,
  };

  const next = [...all];
  next[index] = updated;
  writeStore(next);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const all = readStore();
  const exists = all.some((item) => item.id === id);

  if (!exists) {
    return false;
  }

  const filtered = all.filter((item) => item.id !== id);
  writeStore(filtered);
  return true;
}
