import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({ include: { _count: { select: { products: true } } } });
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">التصنيفات</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {categories.map((c) => (
          <Link key={c.id} href={`/products?category=${c.slug}`} className="card-premium p-5 hover:border-teal-500">
            <h3 className="font-bold mb-1">{c.name}</h3>
            <p className="text-slate-600 text-sm">{c.description}</p>
            <p className="mt-2 text-xs">عدد المنتجات: {c._count.products}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
