import Link from "next/link";
import { getFeaturedProducts } from "@/lib/store";
import { ProductCard } from "@/components/store/product-card";

export default async function HomePage() {
  const products = await getFeaturedProducts();
  return (
    <div className="space-y-12">
      <section className="card-premium p-8 bg-gradient-to-l from-teal-700 to-cyan-700 text-white">
        <h1 className="text-3xl font-bold mb-3">مرحبًا بك في NEWFLIX STORE</h1>
        <p className="text-teal-50 mb-6">اشتراكات رقمية موثوقة وتسليم سريع ودعم احترافي على مدار الساعة.</p>
        <Link href="/products" className="rounded-xl bg-white px-5 py-2 text-teal-700 font-semibold">تصفح المنتجات</Link>
      </section>
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold">العروض المميزة</h2>
          <Link href="/products" className="text-teal-700">عرض الكل</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
