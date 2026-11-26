import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({
    where: { slug },
    include: { products: { where: { isActive: true }, orderBy: { name: "asc" } } },
  });
  if (!category) notFound();

  return (
    <div>
      <h1 className="text-3xl font-semibold">{category.name}</h1>
      <p className="mt-2 max-w-2xl text-black/70">{category.description}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            slug={product.slug}
            image={product.image}
            priceKobo={product.priceKobo}
            stock={product.stock}
          />
        ))}
      </div>
    </div>
  );
}
