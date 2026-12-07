import { prisma } from "@/lib/prisma";
import { deleteProduct, saveProduct } from "@/app/actions/admin";
import { ActionForm } from "@/components/ActionForm";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { name: "asc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Products</h1>
      <ActionForm action={saveProduct} resetOnSuccess className="grid gap-3 rounded-2xl bg-paper p-5 shadow-sm md:grid-cols-2">
        <input name="name" required placeholder="Product name" className="rounded-xl border border-black/10 px-3 py-2" />
        <input name="priceNaira" type="number" required placeholder="Price in naira" className="rounded-xl border border-black/10 px-3 py-2" />
        <select name="categoryId" required className="rounded-xl border border-black/10 px-3 py-2">
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <input name="lowStockThreshold" type="number" defaultValue={5} className="rounded-xl border border-black/10 px-3 py-2" />
        <input name="image" required placeholder="Image URL" className="md:col-span-2 rounded-xl border border-black/10 px-3 py-2" />
        <textarea name="description" required placeholder="Description" className="md:col-span-2 min-h-24 rounded-xl border border-black/10 px-3 py-2" />
        <select name="isActive" defaultValue="true" className="rounded-xl border border-black/10 px-3 py-2">
          <option value="true">Available</option>
          <option value="false">Hidden</option>
        </select>
        <button className="rounded-full bg-green px-4 py-2 text-white">Add product</button>
      </ActionForm>
      <div className="overflow-x-auto rounded-2xl bg-paper shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/10">
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-black/5">
                <td className="p-3">{product.name}{product.isActive ? "" : " (hidden)"}</td>
                <td className="p-3">{product.category.name}</td>
                <td className="p-3">{formatNaira(product.priceKobo)}</td>
                <td className="p-3">{product.stock}</td>
                <td className="p-3">
                  <ActionForm action={deleteProduct}>
                    <input type="hidden" name="id" value={product.id} />
                    <button className="text-red-700">Remove</button>
                  </ActionForm>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
