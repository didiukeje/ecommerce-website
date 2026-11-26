import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";
import { BANK_DETAILS, STORE_PHONE } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-paper p-8 shadow-sm">
      <p className="text-sm uppercase tracking-wide text-green">Order received</p>
      <h1 className="mt-2 text-3xl font-semibold">Thank you, {order.customerName}</h1>
      <p className="mt-3 text-black/70">
        Your order <span className="font-medium">{order.orderNumber}</span> is pending confirmation. We will update you as it is processed.
      </p>
      <ul className="mt-6 space-y-2 text-sm">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between">
            <span>{item.name} × {item.quantity}</span>
            <span>{formatNaira(item.priceKobo * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-lg font-semibold">Total {formatNaira(order.totalKobo)}</p>
      <p className="mt-2 text-sm">Payment: {order.paymentMethod.replaceAll("_", " ")}</p>
      {order.paymentMethod === "BANK_TRANSFER" ? (
        <div className="mt-4 rounded-xl bg-[#f6f1e8] p-4 text-sm">
          <p>Please transfer {formatNaira(order.totalKobo)} to {BANK_DETAILS.accountName}.</p>
          <p>{BANK_DETAILS.bank} · {BANK_DETAILS.accountNumber}</p>
          <p>Narration: {order.orderNumber}</p>
        </div>
      ) : null}
      <p className="mt-6 text-sm text-black/65">Need help? Call {STORE_PHONE}.</p>
    </div>
  );
}
