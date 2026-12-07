import { prisma } from "@/lib/prisma";
import { recordStock } from "@/app/actions/admin";
import { ActionForm } from "@/components/ActionForm";

export const dynamic = "force-dynamic";

export default async function InventoryPage() {
  const [products, movements] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { name: "asc" } }),
    prisma.stockMovement.findMany({
      include: { product: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Inventory</h1>
      <ActionForm action={recordStock} resetOnSuccess className="grid gap-3 rounded-2xl bg-paper p-5 shadow-sm md:grid-cols-2">
        <select name="productId" required className="rounded-xl border border-black/10 px-3 py-2">
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} ({product.stock} in stock)
            </option>
          ))}
        </select>
        <select name="type" className="rounded-xl border border-black/10 px-3 py-2">
          <option value="RECEIVED">Stock received</option>
          <option value="RETURN">Customer return</option>
          <option value="DAMAGED">Damaged goods</option>
          <option value="ADJUSTMENT">Manual adjustment</option>
        </select>
        <input name="quantity" type="number" required placeholder="Quantity (+/- for adjustment)" className="rounded-xl border border-black/10 px-3 py-2" />
        <input name="note" placeholder="Note" className="rounded-xl border border-black/10 px-3 py-2" />
        <button className="rounded-full bg-green px-4 py-2 text-white">Record movement</button>
      </ActionForm>
      <section className="rounded-2xl bg-paper p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Current stock</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th className="p-2">Product</th>
                <th className="p-2">Category</th>
                <th className="p-2">On hand</th>
                <th className="p-2">Alert at</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-black/5">
                  <td className="p-2">{product.name}</td>
                  <td className="p-2">{product.category.name}</td>
                  <td className={`p-2 ${product.stock <= product.lowStockThreshold ? "text-red-700" : ""}`}>{product.stock}</td>
                  <td className="p-2">{product.lowStockThreshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-2xl bg-paper p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Recent movements</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {movements.map((movement) => (
            <li key={movement.id} className="flex justify-between gap-4">
              <span>{movement.product.name} · {movement.type} · {movement.quantity > 0 ? "+" : ""}{movement.quantity}</span>
              <span className="text-black/50">{new Date(movement.createdAt).toLocaleString("en-NG")}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
