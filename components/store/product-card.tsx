import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: any }) {
  const price = product.salePrice ?? product.basePrice;
  return (
    <article className="card-premium p-5 transition hover:-translate-y-1">
      <p className="text-xs text-teal-700 font-semibold mb-2">{product.category.name}</p>
      <h3 className="font-bold mb-2">{product.name}</h3>
      <p className="text-sm text-slate-600 mb-3">{product.shortDescription}</p>
      <div className="flex items-center justify-between">
        <span className="font-bold text-lg">{formatPrice(price)}</span>
        <Link href={`/products/${product.slug}`} className="rounded-lg bg-teal-700 px-3 py-1.5 text-sm text-white">عرض</Link>
      </div>
    </article>
  );
}
