"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

type Props = {
  productId: string;
  name: string;
  priceKobo: number;
  image: string;
  stock: number;
};

export function AddToCart(props: Props) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (props.stock < 1) {
    return <p className="rounded-xl bg-red-50 px-4 py-3 text-red-800">This item is currently out of stock.</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="text-sm">
        Qty
        <input
          type="number"
          min={1}
          max={props.stock}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="ml-2 w-20 rounded-lg border border-black/15 bg-paper px-2 py-2"
        />
      </label>
      <button
        className="rounded-full bg-green px-5 py-2.5 text-white"
        onClick={() => {
          addItem(props, quantity);
          setAdded(true);
        }}
      >
        Add to cart
      </button>
      {added ? <span className="text-sm text-green">Added.</span> : null}
    </div>
  );
}
