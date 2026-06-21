import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-berry">About</p>
          <h1 className="mt-2 font-serif text-5xl font-semibold">Dibuat untuk momen yang terasa personal.</h1>
          <p className="mt-6 leading-8 text-cocoa/72">
            BBR Cake adalah toko kue premium yang mengutamakan rasa seimbang, tampilan rapi, dan layanan pre-order yang jelas. Kami membantu pelanggan memilih cake tanpa ribet, dari ulang tahun intim sampai hampers korporat.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Small batch", "Custom note", "Premium wrap"].map((item) => (
              <div key={item} className="border border-cocoa/10 bg-white p-4 text-center font-bold">{item}</div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden bg-white">
          <Image src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=85" alt="Baker preparing cake" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>
    </div>
  );
}

