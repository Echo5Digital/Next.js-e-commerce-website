"use client";
import Link from "next/link";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { useCart } from "./cart-provider";

export function Header() {
  const { count } = useCart();
  return <header className="header"><div className="container nav">
    <Link className="brand" href="/">FORMA<span>.</span></Link>
    <nav className="desktop-nav"><Link href="/#shop">Shop</Link><Link href="/#collections">Collections</Link><Link href="/#story">Our story</Link></nav>
    <div className="nav-actions"><Link aria-label="Search products" href="/#shop"><Search size={19}/></Link><Link className="bag-link" href="/cart"><ShoppingBag size={19}/><span>{count}</span></Link><button className="mobile-menu" aria-label="Menu"><Menu size={21}/></button></div>
  </div></header>;
}
