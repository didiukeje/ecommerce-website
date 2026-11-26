"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/money";

export default function CartPage() {
  const { items, totalKobo, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-paper p-10 text-center shadow-sm">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <p className="mt-3 text-black/70">Browse a category and add items when you are ready.</p>
        <Link href="/categories" className="mt-6 inline-block rounded-full bg-green px-5 py-2.5 text-white">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold">Shopping cart</h1>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.productId} className="flex flex-col gap-4 rounded-2xl bg-paper p-4 shadow-sm ring-1 ring-black/5 md:flex-row md:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="h-24 w-24 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-green">{formatNaira(item.priceKobo)}</p>
            </div>
            <input
              type="number"
              min={1}
              max={item.stock}
              value={item.quantity}
              onChange={(event) => updateQuantity(item.productId, Number(event.target.value))}
              className="w-20 rounded-lg border border-black/15 px-2 py-2"
            />
            <p className="w-28 font-medium">{formatNaira(item.priceKobo * item.quantity)}</p>
            <button className="text-sm text-red-700" onClick={() => removeItem(item.productId)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-green p-6 text-white md:flex-row md:items-center">
        <p className="text-xl">Total {formatNaira(totalKobo)}</p>
        <Link href="/checkout" className="rounded-full bg-gold px-5 py-2.5 text-green-dark">
          Go to checkout
        </Link>
      </div>
    </div>
  );
}
