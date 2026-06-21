import { PackageCheck, Settings, UserRound } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-berry">Account</p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">Akun Pelanggan</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          { icon: UserRound, title: "Profil", text: "Simpan nama, nomor telepon, dan preferensi rasa favorit." },
          { icon: PackageCheck, title: "Pesanan", text: "Lihat status pre-order, pickup, dan pengiriman." },
          { icon: Settings, title: "Preferensi", text: "Atur alamat utama dan pengingat ulang tahun keluarga." }
        ].map((item) => (
          <section key={item.title} className="border border-cocoa/10 bg-white p-6 shadow-sm">
            <item.icon className="text-berry" size={28} />
            <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-cocoa/70">{item.text}</p>
          </section>
        ))}
      </div>
      <form className="mt-8 grid gap-4 border border-cocoa/10 bg-white p-6">
        <h2 className="text-xl font-bold">Masuk simulasi</h2>
        <input className="focus-ring border border-cocoa/15 bg-cream px-3 py-3" placeholder="Email" />
        <input className="focus-ring border border-cocoa/15 bg-cream px-3 py-3" placeholder="Password" type="password" />
        <button className="focus-ring w-fit bg-berry px-5 py-3 font-bold text-white">Masuk</button>
      </form>
    </div>
  );
}

