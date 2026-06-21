"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { products, type ProductCategory } from "@/lib/products";

const categories: Array<ProductCategory | "All"> = ["All", "Signature Cake", "Birthday", "Hampers", "Pastry"];

export function ProductListing({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory || "All");
  const [maxPrice, setMaxPrice] = useState(450000);
  const [sort, setSort] = useState("Best Sellers");

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      return categoryMatch && product.price <= maxPrice;
    });

    return filtered.sort((a, b) => {
      if (sort === "Price High-to-Low") return b.price - a.price;
      if (sort === "Newest") return Number(Boolean(b.newest)) - Number(Boolean(a.newest));
      return Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller));
    });
  }, [category, maxPrice, sort]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit border border-cocoa/10 bg-white p-5">
        <h2 className="font-bold">Filter</h2>
        <div className="mt-5">
          <label className="text-sm font-bold" htmlFor="category">Kategori</label>
          <select id="category" value={category} onChange={(event) => setCategory(event.target.value)} className="focus-ring mt-2 w-full border border-cocoa/15 bg-cream px-3 py-2">
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="mt-5">
          <label className="text-sm font-bold" htmlFor="price">Harga maksimal</label>
          <input id="price" type="range" min={150000} max={450000} step={25000} value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-3 w-full accent-berry" />
          <p className="mt-1 text-sm text-cocoa/70">Sampai Rp{maxPrice.toLocaleString("id-ID")}</p>
        </div>
        <div className="mt-5">
          <p className="text-sm font-bold">Rasa</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Chocolate", "Berry", "Vanilla", "Coffee"].map((flavor) => (
              <span key={flavor} className="border border-cocoa/15 px-3 py-1 text-sm">{flavor}</span>
            ))}
          </div>
        </div>
      </aside>

      <section>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm font-semibold text-cocoa/70">{visibleProducts.length} produk tersedia</p>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="focus-ring border border-cocoa/15 bg-white px-3 py-2">
            <option>Best Sellers</option>
            <option>Newest</option>
            <option>Price High-to-Low</option>
          </select>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

