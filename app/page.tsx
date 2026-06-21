import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CakeSlice, Gift, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { CakeScene } from "@/components/cake-scene";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);
const categories = ["Signature Cake", "Birthday", "Hampers", "Pastry"];

export default function HomePage() {
  return (
    <div>
      <section className="relative min-h-[620px] overflow-hidden bg-cocoa text-white">
        <Image
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1800&q=85"
          alt="Chocolate cake premium dengan dekorasi berry"
          fill
          priority
          className="object-cover opacity-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-cocoa/94 via-cocoa/66 to-cocoa/20 lg:from-cocoa/90 lg:via-cocoa/50 lg:to-transparent" />
        <div className="absolute inset-y-0 right-0 z-0 w-full bg-gradient-to-l from-berry/38 via-cocoa/10 to-transparent lg:w-3/5" />
        <CakeScene />
        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 bg-white/14 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Sparkles size={16} /> Fresh baked daily
            </p>
            <h1 className="font-serif text-5xl font-semibold leading-tight sm:text-7xl">BBR Cake</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-cream">
              Kue premium, hampers elegan, dan dessert custom untuk ulang tahun, lamaran, acara kantor, serta momen kecil yang pantas dibuat manis.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="focus-ring inline-flex items-center gap-2 bg-berry px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-white hover:text-berry">
                Belanja Sekarang <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="focus-ring inline-flex items-center gap-2 border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-cocoa">
                Tentang BBR
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: CakeSlice, title: "Handmade", text: "Setiap kue dibuat dalam batch kecil agar tekstur dan rasa tetap konsisten." },
            { icon: Truck, title: "Same-day pickup", text: "Pilihan ambil di toko atau kurir instan untuk area terjangkau." },
            { icon: ShieldCheck, title: "Bahan terpercaya", text: "Butter, cokelat, dan buah dipilih untuk rasa yang bersih dan premium." }
          ].map((item) => (
            <div key={item.title} className="border border-cocoa/10 bg-cream p-6">
              <item.icon className="text-berry" size={28} />
              <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-cocoa/72">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-berry">Best sellers</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold">Favorit pelanggan</h2>
          </div>
          <Link href="/products" className="focus-ring inline-flex items-center gap-2 font-bold text-berry">
            Lihat semua <ArrowRight size={18} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-berry">Collections</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold">Pilih sesuai acara</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="group relative min-h-64 overflow-hidden bg-cocoa text-white">
                <Image
                  src={[
                    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
                    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
                    "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=80",
                    "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=80"
                  ][index]}
                  alt={category}
                  fill
                  className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/88 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <Gift size={24} />
                  <h3 className="mt-3 text-2xl font-bold">{category}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Rasanya balance, tidak terlalu manis, dan dekorasinya rapi sekali.", "Nadia, Jakarta"],
            ["Order hampers untuk klien kantor. Packaging premium dan datang tepat waktu.", "Raka, Bekasi"],
            ["Birthday cake anak saya jadi pusat perhatian. Timnya responsif untuk custom warna.", "Maya, Tangerang"]
          ].map(([quote, name]) => (
            <figure key={name} className="border border-cocoa/10 bg-white p-6 shadow-soft">
              <blockquote className="text-lg leading-8">&ldquo;{quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm font-bold text-berry">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
