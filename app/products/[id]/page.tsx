import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/money";
import { AddToCart } from "./purchase";

export const dynamic = "force-dynamic";
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();
  return <main className="container product-detail"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="detail-rating">★ {product.rating.toFixed(1)} <span>· Thoughtfully selected</span></p><h2>{money(product.price)}</h2><p>{product.description}</p><p className="muted">Designed for everyday use. Carefully selected for quality, function and timeless appeal.</p><AddToCart product={{ id: product.id, name: product.name, price: product.price, image: product.image }}/><div className="detail-perks">✓ Secure checkout<br/>✓ Easy 30-day returns<br/>✓ Complimentary shipping over $100</div></div></main>;
}
