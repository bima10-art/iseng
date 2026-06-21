"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const delivery = subtotal > 0 ? 25000 : 0;
  const total = subtotal + delivery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-5xl font-semibold">Keranjang</h1>
      {items.length === 0 ? (
        <div className="mt-8 border border-cocoa/10 bg-white p-8">
          <p className="text-cocoa/70">Keranjang masih kosong.</p>
          <Link href="/products" className="focus-ring mt-5 inline-flex bg-berry px-5 py-3 font-bold text-white">Mulai Belanja</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <section className="grid gap-4">
            {items.map((item) => (
              <article key={`${item.product.id}-${item.size}-${item.flavor}`} className="grid gap-4 border border-cocoa/10 bg-white p-4 sm:grid-cols-[120px_1fr_auto]">
                <div className="relative aspect-square overflow-hidden bg-cream">
                  <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="120px" />
                </div>
                <div>
                  <h2 className="font-bold">{item.product.name}</h2>
                  <p className="mt-1 text-sm text-cocoa/65">{item.size} / {item.flavor}</p>
                  <p className="mt-3 font-bold text-berry">{formatPrice(item.product.price)}</p>
                </div>
                <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                  <div className="flex items-center border border-cocoa/15">
                    <button aria-label="Kurangi" onClick={() => updateQuantity(item.product.id, item.size, item.flavor, item.quantity - 1)} className="focus-ring p-2"><Minus size={16} /></button>
                    <span className="grid w-10 place-items-center text-sm font-bold">{item.quantity}</span>
                    <button aria-label="Tambah" onClick={() => updateQuantity(item.product.id, item.size, item.flavor, item.quantity + 1)} className="focus-ring p-2"><Plus size={16} /></button>
                  </div>
                  <button aria-label="Hapus" onClick={() => removeItem(item.product.id, item.size, item.flavor)} className="focus-ring p-2 text-berry"><Trash2 size={18} /></button>
                </div>
              </article>
            ))}
          </section>
          <aside className="h-fit border border-cocoa/10 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-bold">Ringkasan</h2>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div className="flex justify-between"><span>Delivery</span><strong>{formatPrice(delivery)}</strong></div>
              <div className="border-t border-cocoa/10 pt-3 text-base flex justify-between"><span>Total</span><strong>{formatPrice(total)}</strong></div>
            </div>
            <Link href="/checkout" className="focus-ring mt-6 inline-flex w-full justify-center bg-berry px-5 py-3 font-bold text-white hover:bg-cocoa">Checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}

