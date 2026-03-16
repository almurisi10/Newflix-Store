import { getProducts } from "@/lib/store";
import { ProductCard } from "@/components/store/product-card";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const products = await getProducts(q);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">نتائج البحث: {q}</h1>
      {products.length ? <div className="grid gap-4 md:grid-cols-3">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <p>لا توجد نتائج مطابقة.</p>}
    </div>
  );
}
