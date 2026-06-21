"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, type Product } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const [image, setImage] = useState(product.gallery[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [flavor, setFlavor] = useState(product.flavors[0]);
  const [tab, setTab] = useState("Description");
  const { addItem } = useCart();

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <section>
        <div className="relative aspect-square overflow-hidden bg-white">
          <Image src={image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {product.gallery.map((item) => (
            <button key={item} onClick={() => setImage(item)} className={`focus-ring relative aspect-square overflow-hidden border ${item === image ? "border-berry" : "border-cocoa/10"}`}>
              <Image src={item} alt={`${product.name} thumbnail`} fill className="object-cover" sizes="120px" />
            </button>
          ))}
        </div>
      </section>

      <section className="lg:sticky lg:top-24 lg:h-fit">
        <p className="font-bold text-berry">{product.category}</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">{product.name}</h1>
        <p className="mt-4 text-2xl font-bold">{formatPrice(product.price)}</p>
        <p className="mt-4 leading-7 text-cocoa/72">{product.description}</p>

        <div className="mt-7 grid gap-5">
          <label className="grid gap-2 text-sm font-bold">
            Ukuran
            <select value={size} onChange={(event) => setSize(event.target.value)} className="focus-ring border border-cocoa/15 bg-white px-3 py-3 font-normal">
              {product.sizes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <div>
            <p className="text-sm font-bold">Rasa</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.flavors.map((item) => (
                <button key={item} onClick={() => setFlavor(item)} className={`focus-ring border px-4 py-2 text-sm font-semibold ${flavor === item ? "border-berry bg-berry text-white" : "border-cocoa/15 bg-white"}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button onClick={() => addItem(product, { size, flavor })} className="focus-ring mt-8 inline-flex w-full items-center justify-center gap-2 bg-berry px-6 py-4 font-bold text-white shadow-soft transition hover:bg-cocoa">
          <ShoppingBag size={20} /> Tambah ke Keranjang
        </button>

        <div className="mt-8 border border-cocoa/10 bg-white">
          <div className="grid grid-cols-3 border-b border-cocoa/10">
            {["Description", "Specifications", "Shipping"].map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`focus-ring px-3 py-3 text-sm font-bold ${tab === item ? "bg-cream text-berry" : ""}`}>
                {item}
              </button>
            ))}
          </div>
          <div className="p-5 text-sm leading-7 text-cocoa/72">
            {tab === "Description" ? <p>{product.description}</p> : null}
            {tab === "Specifications" ? (
              <ul className="list-inside list-disc">
                {product.specs.map((spec) => <li key={spec}>{spec}</li>)}
              </ul>
            ) : null}
            {tab === "Shipping" ? <p>{product.shipping}</p> : null}
          </div>
        </div>
      </section>
    </div>
  );
}

