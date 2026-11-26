import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product || !product.isActive) notFound();

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, isActive: true, NOT: { id: product.id } },
    take: 4,
  });

  return (
    <div className="space-y-12">
      <div className="grid gap-8 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="h-[420px] w-full rounded-3xl object-cover" />
        <div>
          <Link href={`/category/${product.category.slug}`} className="text-sm text-green">
            {product.category.name}
          </Link>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-4 text-2xl text-green">{formatNaira(product.priceKobo)}</p>
          <p className="mt-4 leading-7 text-black/75">{product.description}</p>
          <p className="mt-4 text-sm">
            Availability: {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <div className="mt-6">
            <AddToCart
              productId={product.id}
              name={product.name}
              priceKobo={product.priceKobo}
              image={product.image}
              stock={product.stock}
            />
          </div>
        </div>
      </div>
      {related.length > 0 ? (
        <section>
          <h2 className="mb-5 text-2xl font-semibold">Related products</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
