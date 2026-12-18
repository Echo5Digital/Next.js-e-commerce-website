"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { money } from "@/lib/money";

export default function CartPage() {
  const { items, subtotal, remove, setQty, clear } = useCart();
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  async function checkout() {
    if (!customer.trim() || !email.trim()) { setMessage("Please enter your name and email."); return; }
    const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer, email, items: items.map(i => ({ productId: i.id, quantity: i.quantity })) }) });
    const data = await response.json();
    if (!response.ok) { setMessage(data.error || "Unable to place order."); return; }
    clear(); setMessage(`Thank you! Your order ${data.orderId} has been placed.`);
  }
  return <main className="container cart-page"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping bag</h1>{items.length === 0 ? <div className="empty-cart"><p>Your bag is waiting for something good.</p><Link className="btn btn-dark" href="/#shop">Continue shopping</Link>{message && <p>{message}</p>}</div> : <div className="cart-layout"><div className="cart-items">{items.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="qty"><button onClick={() => setQty(item.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => setQty(item.id, item.quantity + 1)}>+</button><button className="remove" onClick={() => remove(item.id)}>Remove</button></div></div><strong>{money(item.price * item.quantity)}</strong></div>)}</div><aside className="checkout-box"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="summary-line"><span>Shipping</span><span>Calculated next</span></div><div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div><label>Your name<input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="Full name"/></label><label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label><button className="btn btn-dark checkout-btn" onClick={checkout}>Place demo order</button><small className="muted">Demo checkout only. Connect a payment provider before accepting real payments.</small>{message && <p className="form-message">{message}</p>}</aside></div>}</main>;
}
