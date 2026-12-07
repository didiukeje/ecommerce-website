import { prisma } from "@/lib/prisma";
import { deleteCategory, saveCategory } from "@/app/actions/admin";
import { ActionForm } from "@/components/ActionForm";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Categories</h1>
      <ActionForm action={saveCategory} resetOnSuccess className="grid gap-3 rounded-2xl bg-paper p-5 shadow-sm">
        <input name="name" required placeholder="Category name" className="rounded-xl border border-black/10 px-3 py-2" />
        <input name="image" required placeholder="Image URL" className="rounded-xl border border-black/10 px-3 py-2" />
        <textarea name="description" required placeholder="Description" className="min-h-20 rounded-xl border border-black/10 px-3 py-2" />
        <button className="w-fit rounded-full bg-green px-4 py-2 text-white">Add category</button>
      </ActionForm>
      <ul className="space-y-3">
        {categories.map((category) => (
          <li key={category.id} className="flex items-center justify-between rounded-2xl bg-paper p-4 shadow-sm">
            <div>
              <p className="font-medium">{category.name}</p>
              <p className="text-sm text-black/60">{category._count.products} products</p>
            </div>
            <ActionForm action={deleteCategory}>
              <input type="hidden" name="id" value={category.id} />
              <button className="text-sm text-red-700">Delete</button>
            </ActionForm>
          </li>
        ))}
      </ul>
    </div>
  );
}
