"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/money";
import { placeOrder } from "@/app/actions/store";
import { BANK_DETAILS } from "@/lib/constants";

export default function CheckoutPage() {
  const { items, totalKobo, clear } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("PAY_ON_DELIVERY");

  if (items.length === 0) {
    return <p>Your cart is empty. Add products before checking out.</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <form
        className="space-y-4 rounded-3xl bg-paper p-6 shadow-sm"
        action={async (formData) => {
          setPending(true);
          setError("");
          formData.set("cart", JSON.stringify(items.map((item) => ({ productId: item.productId, quantity: item.quantity }))));
          const result = await placeOrder(formData);
          setPending(false);
          if (!result.ok) {
            setError(result.error);
            return;
          }
          clear();
          router.push(`/order/${result.orderNumber}`);
        }}
      >
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <input name="customerName" required placeholder="Full name" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="email" type="email" required placeholder="Email" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="phone" required placeholder="Phone number" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="address" required placeholder="Street address" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="city" required placeholder="City" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <select name="deliveryMethod" className="w-full rounded-xl border border-black/10 px-4 py-3">
          <option value="DELIVERY">Home delivery</option>
          <option value="COLLECTION">Collect from store</option>
        </select>
        <select
          name="paymentMethod"
          value={paymentMethod}
          onChange={(event) => setPaymentMethod(event.target.value)}
          className="w-full rounded-xl border border-black/10 px-4 py-3"
        >
          <option value="PAY_ON_DELIVERY">Pay on delivery / collection</option>
          <option value="BANK_TRANSFER">Bank transfer</option>
        </select>
        {paymentMethod === "BANK_TRANSFER" ? (
          <div className="rounded-xl bg-[#f6f1e8] p-4 text-sm">
            <p>Transfer to {BANK_DETAILS.accountName}</p>
            <p>{BANK_DETAILS.bank} · {BANK_DETAILS.accountNumber}</p>
            <p className="mt-2 text-black/60">Use your order number as the transfer narration after you place the order.</p>
          </div>
        ) : null}
        <textarea name="notes" placeholder="Delivery notes (optional)" className="min-h-24 w-full rounded-xl border border-black/10 px-4 py-3" />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button disabled={pending} className="rounded-full bg-green px-5 py-3 text-white disabled:opacity-60">
          {pending ? "Placing order..." : `Place order · ${formatNaira(totalKobo)}`}
        </button>
      </form>
      <aside className="h-fit rounded-3xl bg-paper p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Order summary</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-3">
              <span>{item.name} × {item.quantity}</span>
              <span>{formatNaira(item.priceKobo * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-lg font-semibold">Total {formatNaira(totalKobo)}</p>
      </aside>
    </div>
  );
}
