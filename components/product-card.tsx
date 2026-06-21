"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Plus } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden border border-cocoa/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute left-3 top-3 bg-white/90 px-3 py-1 text-xs font-bold text-berry">
          {product.category}
        </span>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold leading-snug">{product.name}</h3>
            <p className="mt-1 text-sm text-cocoa/62">{product.rating.toFixed(1)} rating</p>
          </div>
          <p className="shrink-0 text-sm font-bold text-berry">{formatPrice(product.price)}</p>
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <Link href={`/products/${product.slug}`} className="focus-ring inline-flex items-center justify-center gap-2 border border-cocoa/15 px-3 py-2 text-sm font-bold hover:border-berry hover:text-berry">
            <Eye size={16} /> Quick View
          </Link>
          <button
            aria-label={`Tambah ${product.name} ke keranjang`}
            onClick={() => addItem(product)}
            className="focus-ring grid h-10 w-10 place-items-center bg-cocoa text-white hover:bg-berry"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

