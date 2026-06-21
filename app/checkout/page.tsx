"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CreditCard, Loader2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/products";
import { simulatePaymentGateway } from "@/lib/payment";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const delivery = subtotal > 0 ? 25000 : 0;
  const total = subtotal + delivery;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setStatus("");
    const response = await simulatePaymentGateway({
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      address: String(form.get("address") || ""),
      total
    });
    setLoading(false);
    setStatus(`${response.message} Ref: ${response.reference}`);
    if (response.status === "approved") {
      clearCart();
    }
  }

  if (items.length === 0 && !status) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-serif text-5xl font-semibold">Checkout</h1>
        <div className="mt-8 border border-cocoa/10 bg-white p-8">
          <p className="text-cocoa/70">Belum ada produk untuk checkout.</p>
          <Link href="/products" className="focus-ring mt-5 inline-flex bg-berry px-5 py-3 font-bold text-white">Pilih Produk</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-5xl font-semibold">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="grid gap-5 border border-cocoa/10 bg-white p-6">
          <label className="grid gap-2 text-sm font-bold">
            Nama Lengkap
            <input required name="name" className="focus-ring border border-cocoa/15 bg-cream px-3 py-3 font-normal" placeholder="Nama penerima" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Email
            <input required name="email" type="email" className="focus-ring border border-cocoa/15 bg-cream px-3 py-3 font-normal" placeholder="nama@email.com" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Alamat / Catatan Pickup
            <textarea required name="address" rows={4} className="focus-ring border border-cocoa/15 bg-cream px-3 py-3 font-normal" placeholder="Alamat pengiriman atau jam pickup" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Metode Pembayaran
            <select name="payment" className="focus-ring border border-cocoa/15 bg-cream px-3 py-3 font-normal">
              <option>BBR Pay Simulation</option>
              <option>Transfer Bank Simulation</option>
            </select>
          </label>
          <button disabled={loading} className="focus-ring inline-flex items-center justify-center gap-2 bg-berry px-6 py-4 font-bold text-white hover:bg-cocoa disabled:opacity-70">
            {loading ? <Loader2 className="animate-spin" size={20} /> : <CreditCard size={20} />} Bayar Sekarang
          </button>
          {status ? <p className="border border-pistachio bg-pistachio/20 p-4 text-sm font-semibold">{status}</p> : null}
        </form>
        <aside className="h-fit border border-cocoa/10 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-bold">Pesanan</h2>
          <div className="mt-5 grid gap-3 text-sm">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.flavor}`} className="flex justify-between gap-4">
                <span>{item.quantity}x {item.product.name}</span>
                <strong>{formatPrice(item.quantity * item.product.price)}</strong>
              </div>
            ))}
            <div className="border-t border-cocoa/10 pt-3 flex justify-between"><span>Delivery</span><strong>{formatPrice(delivery)}</strong></div>
            <div className="text-base flex justify-between"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

