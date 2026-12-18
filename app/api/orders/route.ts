import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customer = String(body.customer || "").trim();
    const email = String(body.email || "").trim();
    const items = body.items;
    if (!customer || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Please provide valid customer details and at least one item." }, { status: 400 });
    }
    const productIds = items.map((item: { productId: string }) => String(item.productId));
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
    const orderItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find(p => p.id === item.productId);
      const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      if (!product) throw new Error("One of the selected products is unavailable.");
      return { productId: product.id, quantity, price: product.price };
    });
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await prisma.order.create({ data: { customer, email, total, items: { create: orderItems } } });
    return NextResponse.json({ orderId: order.id, total }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to create order." }, { status: 500 });
  }
}
