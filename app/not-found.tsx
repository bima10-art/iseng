import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="font-serif text-5xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-4 text-cocoa/70">Produk atau halaman yang kamu cari belum tersedia.</p>
      <Link href="/products" className="focus-ring mt-6 inline-flex bg-berry px-5 py-3 font-bold text-white">Kembali ke katalog</Link>
    </div>
  );
}

