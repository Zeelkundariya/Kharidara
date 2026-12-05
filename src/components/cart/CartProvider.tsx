"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  imageUrl: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "kharidara_cart_v1";
const CART_EVENT = "kharidara-cart-updated";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCart(items: CartItem[]) {
  try {
    const raw = JSON.stringify(items);
    cachedRaw = raw;
    cachedParsed = items;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function subscribeToCart(callback: () => void) {
  window.addEventListener(CART_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CART_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const items = useSyncExternalStore(
    subscribeToCart,
    readCartSnapshot,
    () => EMPTY_CART
  );

  const addItem = useCallback(
    (newItem: Omit<CartItem, "quantity">, quantity = 1) => {
      const current = readCartSnapshot();
      const existing = current.find((i) => i.productId === newItem.productId);
      const next = existing
        ? current.map((i) =>
            i.productId === newItem.productId
              ? { ...i, quantity: Math.min(20, i.quantity + quantity) }
              : i
          )
        : [...current, { ...newItem, quantity }];
      writeCart(next);
    },
    []
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = readCartSnapshot();
    const next =
      quantity <= 0
        ? current.filter((i) => i.productId !== productId)
        : current.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(20, quantity) }
              : i
          );
    writeCart(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = readCartSnapshot();
    writeCart(current.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, totalItems, subtotal, addItem, updateQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
