import { ProductCard } from "@/components/store/product-card";
import { getProducts } from "@/lib/store";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  const products = await getProducts(params.q, params.category);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">جميع المنتجات</h1>
      <div className="grid gap-4 md:grid-cols-3">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}
