export interface ProductVariant {
  id: string;
  color: string;
  size?: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subCategory: string;
  brand: string;
  stock: number;
  rating: number;
  imageUrl: string;
  variants: ProductVariant[];
}
