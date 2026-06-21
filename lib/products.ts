export type ProductCategory = "Signature Cake" | "Birthday" | "Hampers" | "Pastry";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  rating: number;
  image: string;
  gallery: string[];
  description: string;
  specs: string[];
  shipping: string;
  flavors: string[];
  sizes: string[];
  bestSeller?: boolean;
  newest?: boolean;
};

export const products: Product[] = [
  {
    id: "cake-001",
    name: "Velvet Berry Celebration",
    slug: "velvet-berry-celebration",
    category: "Signature Cake",
    price: 385000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Layer red velvet lembut dengan cream cheese frosting, berry compote, dan dekorasi buah segar.",
    specs: ["Pre-order minimal H-1", "Diameter 16 cm atau 20 cm", "Tulisan custom gratis"],
    shipping: "Ambil di toko atau kirim instant courier maksimal 12 km dari outlet.",
    flavors: ["Red Velvet", "Vanilla Berry"],
    sizes: ["16 cm", "20 cm"],
    bestSeller: true
  },
  {
    id: "cake-002",
    name: "Dark Truffle Royale",
    slug: "dark-truffle-royale",
    category: "Signature Cake",
    price: 420000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Chocolate sponge pekat, ganache dark chocolate, dan truffle cream untuk pecinta cokelat yang matang.",
    specs: ["Cokelat couverture", "Less sugar option", "Candle set tersedia"],
    shipping: "Direkomendasikan instant courier agar ganache tetap rapi.",
    flavors: ["Dark Chocolate", "Mocha"],
    sizes: ["16 cm", "20 cm", "24 cm"],
    bestSeller: true
  },
  {
    id: "cake-003",
    name: "Pastel Birthday Bloom",
    slug: "pastel-birthday-bloom",
    category: "Birthday",
    price: 345000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Kue ulang tahun bernuansa pastel dengan buttercream halus dan pilihan warna custom.",
    specs: ["Custom warna", "Topper nama", "Cocok untuk anak dan dewasa"],
    shipping: "Wajib dikirim dengan mobil untuk ukuran 24 cm.",
    flavors: ["Vanilla", "Chocolate", "Strawberry"],
    sizes: ["14 cm", "18 cm", "24 cm"],
    newest: true
  },
  {
    id: "cake-004",
    name: "BBR Petite Hampers",
    slug: "bbr-petite-hampers",
    category: "Hampers",
    price: 275000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Hampers cantik berisi mini cake, cookies, kartu ucapan, dan ribbon premium.",
    specs: ["Kartu ucapan gratis", "Pilihan ribbon", "Minimal order korporat 10 pcs"],
    shipping: "Aman untuk same-day delivery area Jabodetabek.",
    flavors: ["Mixed Box"],
    sizes: ["Regular", "Premium"],
    bestSeller: true
  },
  {
    id: "cake-005",
    name: "Almond Butter Croissant Box",
    slug: "almond-butter-croissant-box",
    category: "Pastry",
    price: 168000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Croissant flaky dengan almond cream dan butter aroma ringan. Isi 6 pcs.",
    specs: ["Isi 6 pcs", "Baked fresh morning", "Best consumed same day"],
    shipping: "Tersedia pickup mulai pukul 10.00.",
    flavors: ["Almond", "Butter"],
    sizes: ["Box 6", "Box 12"],
    newest: true
  },
  {
    id: "cake-006",
    name: "Classic Tiramisu Tray",
    slug: "classic-tiramisu-tray",
    category: "Signature Cake",
    price: 310000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1542326237-94b1c5a538d4?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Tiramisu lembut dengan espresso soak, mascarpone cream, dan cocoa powder.",
    specs: ["Mengandung kopi", "Ukuran tray keluarga", "Disajikan dingin"],
    shipping: "Gunakan cooler bag untuk pengiriman lebih dari 30 menit.",
    flavors: ["Espresso", "Non-alcohol"],
    sizes: ["Small Tray", "Family Tray"],
    bestSeller: true
  }
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

