import Link from "next/link";
import { formatNaira } from "@/lib/money";

type ProductCardProps = {
  name: string;
  slug: string;
  image: string;
  priceKobo: number;
  stock: number;
  categoryName?: string;
};

export function ProductCard({ name, slug, image, priceKobo, stock, categoryName }: ProductCardProps) {
  const available = stock > 0;
  return (
    <Link href={`/product/${slug}`} className="overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-black/5">
      <div className="relative h-48 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={name} className="h-full w-full object-cover" />
        <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${available ? "bg-green text-white" : "bg-red-700 text-white"}`}>
          {available ? "In stock" : "Out of stock"}
        </span>
      </div>
      <div className="space-y-1 p-4">
        {categoryName ? <p className="text-xs uppercase tracking-wide text-black/50">{categoryName}</p> : null}
        <h3 className="font-medium">{name}</h3>
        <p className="text-green">{formatNaira(priceKobo)}</p>
      </div>
    </Link>
  );
}
