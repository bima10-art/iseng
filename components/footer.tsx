import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-2xl font-bold">BBR Cake</p>
          <p className="mt-3 text-sm leading-6 text-cocoa/70">
            Kue premium dan hampers untuk momen personal, keluarga, dan korporat.
          </p>
        </div>
        <div>
          <p className="font-bold">Navigasi</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/products" className="hover:text-berry">Produk</Link>
            <Link href="/cart" className="hover:text-berry">Keranjang</Link>
            <Link href="/checkout" className="hover:text-berry">Checkout</Link>
          </div>
        </div>
        <div>
          <p className="font-bold">Jam Operasional</p>
          <p className="mt-3 text-sm leading-6 text-cocoa/70">
            Senin-Minggu, 09.00-20.00. Pre-order custom cake minimal H-2.
          </p>
        </div>
      </div>
    </footer>
  );
}

