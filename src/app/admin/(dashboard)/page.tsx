import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [productCount, pendingOrders, lowStock, paidOrders] = await Promise.all([
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
    }),
    prisma.order.findMany({
      where: { paymentStatus: "PAID", status: { not: "CANCELLED" } },
      select: { totalKobo: true },
    }),
  ]);

  const alerts = lowStock.filter((product) => product.stock <= product.lowStockThreshold);
  const sales = paidOrders.reduce((sum, order) => sum + order.totalKobo, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm text-black/60">Active products</p><p className="mt-2 text-3xl">{productCount}</p></div>
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm text-black/60">Pending orders</p><p className="mt-2 text-3xl">{pendingOrders}</p></div>
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm text-black/60">Paid sales</p><p className="mt-2 text-3xl">{formatNaira(sales)}</p></div>
      </div>
      <section className="rounded-2xl bg-paper p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Low-stock alerts</h2>
          <Link href="/admin/inventory" className="text-sm text-green">Manage stock</Link>
        </div>
        {alerts.length === 0 ? (
          <p className="mt-4 text-sm text-black/60">No products are below their restock level.</p>
        ) : (
          <ul className="mt-4 divide-y divide-black/5">
            {alerts.map((product) => (
              <li key={product.id} className="flex items-center justify-between py-3 text-sm">
                <span>{product.name} · {product.category.name}</span>
                <span className="text-red-700">{product.stock} left</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
