import type { Product } from "@/types/product";

export const dummyProducts: Product[] = [
  {
    id: "101",
    name: "SoundPulse Wireless Earphones",
    description:
      "Lightweight Bluetooth earphones with clear bass and 24-hour charging case.",
    price: 49,
    category: "electronics",
    subCategory: "earphone",
    brand: "SoundPulse",
    stock: 35,
    rating: 4.5,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "101-blk", color: "Black", price: 49, stock: 20 },
      { id: "101-wht", color: "White", price: 52, stock: 15 },
    ],
  },
  {
    id: "102",
    name: "NovaPhone X12 Smartphone",
    description:
      "6.5-inch OLED display smartphone with dual camera and fast charging.",
    price: 499,
    category: "electronics",
    subCategory: "mobile",
    brand: "NovaTech",
    stock: 18,
    rating: 4.7,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "102-128", color: "Midnight", size: "128GB", price: 499, stock: 10 },
      { id: "102-256", color: "Silver", size: "256GB", price: 569, stock: 8 },
    ],
  },
  {
    id: "103",
    name: "AeroBook 14 Laptop",
    description:
      "Slim everyday laptop built for study, work, and smooth multitasking.",
    price: 899,
    category: "electronics",
    subCategory: "laptop",
    brand: "AeroTech",
    stock: 12,
    rating: 4.6,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "103-gry", color: "Space Gray", size: "16GB", price: 899, stock: 12 },
    ],
  },
  {
    id: "104",
    name: "UrbanStride Running Shoes",
    description:
      "Breathable mesh running shoes with cushioned sole for daily comfort.",
    price: 79,
    category: "fashion",
    subCategory: "shoes",
    brand: "UrbanStride",
    stock: 42,
    rating: 4.4,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "104-9", color: "Navy", size: "US 9", price: 79, stock: 22 },
      { id: "104-10", color: "Black", size: "US 10", price: 79, stock: 20 },
    ],
  },
  {
    id: "105",
    name: "ChronoFit Smart Watch",
    description:
      "Track steps, heart rate, and notifications with a 7-day battery life.",
    price: 149,
    category: "accessories",
    subCategory: "watch",
    brand: "ChronoFit",
    stock: 27,
    rating: 4.5,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "105-blk", color: "Charcoal", price: 149, stock: 15 },
      { id: "105-blu", color: "Ocean Blue", price: 149, stock: 12 },
    ],
  },
  {
    id: "106",
    name: "BrewMaster Coffee Kettle",
    description:
      "Stainless steel gooseneck kettle with fast boil and auto shut-off.",
    price: 65,
    category: "home",
    subCategory: "kitchen",
    brand: "HomeCraft",
    stock: 30,
    rating: 4.8,
    imageUrl: "/images/logo.svg",
    variants: [
      { id: "106-stl", color: "Brushed Steel", price: 65, stock: 30 },
    ],
  },
];

export const productCategories = Array.from(
  new Set(dummyProducts.map((p) => p.category))
);

export const productSubCategories = Array.from(
  new Set(dummyProducts.map((p) => p.subCategory))
);

export const productBrands = Array.from(
  new Set(dummyProducts.map((p) => p.brand))
);
