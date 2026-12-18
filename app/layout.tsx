import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "FORMA — Objects for everyday living",
  description: "Discover thoughtful essentials for your everyday life."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          {children}
          <footer className="footer"><div className="container footer-inner"><strong>FORMA</strong><span>Considered essentials. Better everyday living.</span><span>© 2026 FORMA Studio</span></div></footer>
        </CartProvider>
      </body>
    </html>
  );
}
