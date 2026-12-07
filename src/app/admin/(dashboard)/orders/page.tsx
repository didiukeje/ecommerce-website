import { prisma } from "@/lib/prisma";
import { updateOrder } from "@/app/actions/admin";
import { ActionForm } from "@/components/ActionForm";
import { formatNaira } from "@/lib/money";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Orders</h1>
      {orders.length === 0 ? <p>No orders yet.</p> : null}
      {orders.map((order) => (
        <article key={order.id} className="rounded-2xl bg-paper p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-semibold">{order.orderNumber}</p>
              <p className="text-sm text-black/60">{order.customerName} · {order.phone} · {order.email}</p>
              <p className="text-sm text-black/60">{order.address}, {order.city} · {order.deliveryMethod.replaceAll("_", " ")}</p>
            </div>
            <p className="font-medium">{formatNaira(order.totalKobo)}</p>
          </div>
          <ul className="mt-3 text-sm">
            {order.items.map((item) => (
              <li key={item.id}>{item.name} × {item.quantity}</li>
            ))}
          </ul>
          <ActionForm action={updateOrder} className="mt-4 flex flex-wrap gap-3">
            <input type="hidden" name="id" value={order.id} />
            <select name="status" defaultValue={order.status} className="rounded-xl border border-black/10 px-3 py-2 text-sm">
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <select name="paymentStatus" defaultValue={order.paymentStatus} className="rounded-xl border border-black/10 px-3 py-2 text-sm">
              {PAYMENT_STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <button className="rounded-full bg-green px-4 py-2 text-sm text-white">Update</button>
          </ActionForm>
        </article>
      ))}
    </div>
  );
}
