import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-semibold">Product categories</h1>
      <p className="mt-2 max-w-2xl text-black/70">Browse the store by category to find foods, appliances, fashion, electronics, and more.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {categories.map((category) => (
          <Link key={category.id} href={`/category/${category.slug}`} className="flex overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-black/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={category.image} alt="" className="h-36 w-36 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-medium">{category.name}</h2>
              <p className="mt-1 text-sm text-black/65">{category.description}</p>
              <p className="mt-3 text-sm text-green">{category._count.products} products</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
