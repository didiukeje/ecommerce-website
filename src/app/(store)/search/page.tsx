import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const products = query
    ? await prisma.product.findMany({
        where: {
          isActive: true,
          OR: [
            { name: { contains: query } },
            { description: { contains: query } },
            { category: { name: { contains: query } } },
          ],
        },
        include: { category: true },
      })
    : [];

  return (
    <div>
      <h1 className="text-3xl font-semibold">Search</h1>
      <form className="mt-4">
        <input
          name="q"
          defaultValue={query}
          placeholder="Search for rice, kettle, lotion..."
          className="w-full max-w-xl rounded-full border border-black/10 bg-paper px-5 py-3"
        />
      </form>
      {query ? (
        <p className="mt-6 text-sm text-black/60">
          {products.length} result{products.length === 1 ? "" : "s"} for “{query}”
        </p>
      ) : (
        <p className="mt-6 text-black/70">Type a product name or category to get started.</p>
      )}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            slug={product.slug}
            image={product.image}
            priceKobo={product.priceKobo}
            stock={product.stock}
            categoryName={product.category.name}
          />
        ))}
      </div>
    </div>
  );
}
