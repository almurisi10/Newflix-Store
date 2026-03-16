import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function createCategory(formData: FormData) {
  "use server";
  await prisma.category.create({ data: { name: String(formData.get("name")), slug: String(formData.get("slug")), description: String(formData.get("description")) } });
  revalidatePath("/admin/categories");
}

export default async function AdminCategories() {
  const categories = await prisma.category.findMany({ include: { _count: { select: { products: true } } } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">إدارة التصنيفات</h1>
      <form action={createCategory} className="card-premium p-4 grid gap-2 md:grid-cols-4">
        <input name="name" className="rounded border p-2" placeholder="اسم التصنيف" required />
        <input name="slug" className="rounded border p-2" placeholder="slug" required />
        <input name="description" className="rounded border p-2" placeholder="الوصف" required />
        <button className="rounded bg-teal-700 text-white">إضافة</button>
      </form>
      <div className="grid gap-3 md:grid-cols-2">{categories.map((c) => <div key={c.id} className="card-premium p-4"><p className="font-bold">{c.name}</p><p>{c.description}</p><p className="text-sm">المنتجات: {c._count.products}</p></div>)}</div>
    </div>
  );
}
