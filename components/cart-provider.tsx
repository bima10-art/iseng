"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

export type CartItem = {
  product: Product;
  quantity: number;
  size: string;
  flavor: string;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, options?: { size?: string; flavor?: string }) => void;
  removeItem: (id: string, size: string, flavor: string) => void;
  updateQuantity: (id: string, size: string, flavor: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem: CartContextValue["addItem"] = (product, options) => {
    const size = options?.size ?? product.sizes[0];
    const flavor = options?.flavor ?? product.flavors[0];

    setItems((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id && item.size === size && item.flavor === flavor
      );

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id && item.size === size && item.flavor === flavor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1, size, flavor }];
    });
  };

  const removeItem: CartContextValue["removeItem"] = (id, size, flavor) => {
    setItems((current) =>
      current.filter((item) => !(item.product.id === id && item.size === size && item.flavor === flavor))
    );
  };

  const updateQuantity: CartContextValue["updateQuantity"] = (id, size, flavor, quantity) => {
    setItems((current) =>
      current.map((item) =>
        item.product.id === id && item.size === size && item.flavor === flavor
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);

    return {
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

