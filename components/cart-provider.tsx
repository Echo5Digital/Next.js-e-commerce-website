"use client";
import { createContext, useContext, useMemo, useState } from "react";

export type CartItem = { id: string; name: string; price: number; image: string; quantity: number };
type CartContextType = { items: CartItem[]; count: number; subtotal: number; add: (item: Omit<CartItem, "quantity">) => void; remove: (id: string) => void; setQty: (id: string, qty: number) => void; clear: () => void };
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const value = useMemo(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    add: (product: Omit<CartItem, "quantity">) => setItems(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }];
    }),
    remove: (id: string) => setItems(current => current.filter(item => item.id !== id)),
    setQty: (id: string, qty: number) => setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, qty) } : item)),
    clear: () => setItems([])
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
