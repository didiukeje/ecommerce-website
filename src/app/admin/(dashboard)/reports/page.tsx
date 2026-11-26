import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const [orders, movements, products] = await Promise.all([
    prisma.order.findMany({
      where: { createdAt: { gte: since }, status: { not: "CANCELLED" } },
    }),
    prisma.stockMovement.findMany({
      where: { createdAt: { gte: since } },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.findMany({ include: { category: true }, orderBy: { stock: "asc" } }),
  ]);

  const revenue = orders
    .filter((order) => order.paymentStatus === "PAID")
    .reduce((sum, order) => sum + order.totalKobo, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Reports</h1>
      <p className="text-sm text-black/60">Last 30 days</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm">Orders</p><p className="mt-2 text-3xl">{orders.length}</p></div>
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm">Paid revenue</p><p className="mt-2 text-3xl">{formatNaira(revenue)}</p></div>
        <div className="rounded-2xl bg-paper p-5 shadow-sm"><p className="text-sm">Stock events</p><p className="mt-2 text-3xl">{movements.length}</p></div>
      </div>
      <section className="rounded-2xl bg-paper p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Stock snapshot</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {products.map((product) => (
            <li key={product.id} className="flex justify-between">
              <span>{product.name} · {product.category.name}</span>
              <span>{product.stock}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
