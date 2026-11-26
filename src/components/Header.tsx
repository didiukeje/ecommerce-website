"use client";

import Link from "next/link";
import { useState } from "react";
import { STORE_NAME } from "@/lib/constants";
import { useCart } from "@/lib/cart";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-[#f6f1e8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight text-green">
          {STORE_NAME}
        </Link>
        <form action="/search" className="hidden flex-1 md:block">
          <input
            name="q"
            placeholder="Search products"
            className="w-full rounded-full border border-black/10 bg-paper px-4 py-2 outline-none focus:border-green"
          />
        </form>
        <nav className="hidden items-center gap-5 text-sm md:flex">
          <Link href="/categories">Categories</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart" className="rounded-full bg-green px-4 py-2 text-white">
            Cart ({count})
          </Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
          Menu
        </button>
      </div>
      {open ? (
        <div className="space-y-3 border-t border-black/8 px-4 py-4 md:hidden">
          <form action="/search">
            <input name="q" placeholder="Search products" className="w-full rounded-full border border-black/10 bg-paper px-4 py-2" />
          </form>
          <Link href="/categories" onClick={() => setOpen(false)} className="block">Categories</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block">Contact</Link>
          <Link href="/cart" onClick={() => setOpen(false)} className="block font-medium text-green">
            Cart ({count})
          </Link>
        </div>
      ) : null}
    </header>
  );
}
