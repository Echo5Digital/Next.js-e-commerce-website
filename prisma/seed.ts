import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const products = [
  { name: "Studio Wireless Headphones", category: "Electronics", description: "Immersive sound, all-day comfort and a beautifully minimal silhouette.", price: 129, oldPrice: 159, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", badge: "BESTSELLER", rating: 4.9 },
  { name: "Everyday Leather Tote", category: "Accessories", description: "A versatile everyday carryall crafted for modern routines.", price: 89, oldPrice: 110, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", badge: "NEW", rating: 4.8 },
  { name: "Minimal Ceramic Set", category: "Home", description: "Thoughtful forms and soft neutral tones for your table.", price: 54, image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85", rating: 4.7 },
  { name: "Everyday Runner", category: "Fashion", description: "Lightweight comfort with a clean, versatile design.", price: 98, oldPrice: 120, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", badge: "SALE", rating: 4.9 },
  { name: "Modern Desk Lamp", category: "Home", description: "A warm, focused glow for your workspace and reading nook.", price: 72, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85", rating: 4.6 },
  { name: "Daily Carry Backpack", category: "Accessories", description: "Smart storage and understated style for wherever the day goes.", price: 115, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", badge: "POPULAR", rating: 4.8 },
  { name: "Classic Sunglasses", category: "Fashion", description: "A timeless frame with a lightweight feel and confident finish.", price: 64, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", rating: 4.7 },
  { name: "Soft Knit Throw", category: "Home", description: "An inviting layer of texture for slow mornings and quiet evenings.", price: 78, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", rating: 4.8 }
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  for (const p of products) {
    await prisma.product.create({ data: p });
  }
}
main().finally(() => prisma.$disconnect());
