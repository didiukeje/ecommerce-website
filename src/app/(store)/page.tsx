import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, featured, lowNotice] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.product.count({ where: { isActive: true, stock: { gt: 0 } } }),
  ]);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-green px-6 py-12 text-white md:px-12">
        <p className="text-sm uppercase tracking-[0.2em] text-gold">Online store and inventory</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">{STORE_NAME}</h1>
        <p className="mt-4 max-w-xl text-white/85">{STORE_TAGLINE}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/categories" className="rounded-full bg-gold px-5 py-2.5 text-green-dark">
            Browse categories
          </Link>
          <Link href="/search" className="rounded-full border border-white/30 px-5 py-2.5">
            Search products
          </Link>
        </div>
        <p className="mt-6 text-sm text-white/70">{lowNotice} items currently available to order.</p>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Shop by category</h2>
          <Link href="/categories" className="text-sm text-green">View all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link key={category.id} href={`/category/${category.slug}`} className="overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={category.image} alt="" className="h-28 w-full object-cover" />
              <div className="p-3">
                <p className="font-medium">{category.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Featured products</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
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
      </section>
    </div>
  );
}
