import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { AddToCartButton } from "@/components/store/add-to-cart";

export default async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return notFound();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card-premium h-80" />
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-slate-600">{product.description}</p>
        <p className="text-sm">المدة: {product.duration} | الخطة: {product.planName}</p>
        <p className="text-xl font-bold text-teal-700">{formatPrice(product.salePrice ?? product.basePrice)}</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
