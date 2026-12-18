"use client";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "./cart-provider";
import { money } from "@/lib/money";

export type ProductShape = { id: string; name: string; category: string; description: string; price: number; oldPrice: number | null; image: string; badge: string | null; rating: number };
export function ProductCard({ product }: { product: ProductShape }) {
  const { add } = useCart();
  const [liked, setLiked] = useState(false);
  return <article className="product-card">
    <div className="product-image-wrap"><Link href={`/products/${product.id}`}><img src={product.image} alt={product.name}/></Link>{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`heart ${liked ? "liked" : ""}`} onClick={() => setLiked(!liked)} aria-label="Add to wishlist"><Heart size={17} fill={liked ? "currentColor" : "none"}/></button><button className="quick-add" onClick={() => add({ id: product.id, name: product.name, price: product.price, image: product.image })}><Plus size={17}/> Quick add</button></div>
    <div className="product-meta"><span>{product.category}</span><span>★ {product.rating.toFixed(1)}</span></div>
    <Link className="product-name" href={`/products/${product.id}`}>{product.name}</Link>
    <div className="price-row"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
  </article>;
}
