"use client";

import Link from "next/link";
import { Menu, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "@/components/cart-provider";

const links = [
  ["Shop", "/products"],
  ["About", "/about"],
  ["Account", "/account"]
];

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring font-serif text-2xl font-bold text-cocoa">
          BBR Cake
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="focus-ring text-sm font-semibold text-cocoa/78 hover:text-berry">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/account" aria-label="Akun" className="focus-ring hidden p-2 text-cocoa hover:text-berry sm:inline-flex">
            <UserRound size={21} />
          </Link>
          <Link href="/cart" aria-label="Keranjang" className="focus-ring relative p-2 text-cocoa hover:text-berry">
            <ShoppingBag size={22} />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-xs font-bold text-white">
                {itemCount}
              </span>
            ) : null}
          </Link>
          <button aria-label="Menu" className="focus-ring p-2 text-cocoa md:hidden">
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

