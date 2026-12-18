"use client";
import { useCart } from "@/components/cart-provider";
export function AddToCart({ product }: { product: { id: string; name: string; price: number; image: string } }) {
  const { add } = useCart();
  return <button className="btn btn-dark add-cart" onClick={() => add(product)}>Add to bag</button>;
}
