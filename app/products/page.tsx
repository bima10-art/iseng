import { ProductListing } from "@/components/product-listing";

export default function ProductsPage({
  searchParams
}: {
  searchParams: { category?: string };
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-berry">Shop</p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">Katalog BBR Cake</h1>
      <p className="mt-4 max-w-2xl leading-7 text-cocoa/70">
        Temukan cake, pastry, dan hampers siap pesan. Gunakan filter untuk memilih kategori dan rentang harga.
      </p>
      <div className="mt-10">
        <ProductListing initialCategory={searchParams.category} />
      </div>
    </div>
  );
}

