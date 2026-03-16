import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function createProduct(formData: FormData) {
  "use server";
  await prisma.product.create({
    data: {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      shortDescription: String(formData.get("shortDescription")),
      description: String(formData.get("description")),
      image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37",
      duration: String(formData.get("duration")),
      planName: String(formData.get("planName")),
      productType: "Digital Subscription",
      basePrice: Number(formData.get("basePrice")),
      salePrice: Number(formData.get("salePrice")),
      categoryId: String(formData.get("categoryId")),
      active: true
    }
  });
  revalidatePath("/admin/products");
}

async function toggleProduct(formData: FormData) {
  "use server";
  const id = String(formData.get("id"));
  const active = formData.get("active") === "true";
  await prisma.product.update({ where: { id }, data: { active: !active } });
  revalidatePath("/admin/products");
}

export default async function AdminProducts() {
  const [products, categories] = await Promise.all([prisma.product.findMany({ include: { category: true } }), prisma.category.findMany()]);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">إدارة المنتجات</h1>
      <form action={createProduct} className="card-premium p-4 grid gap-2 md:grid-cols-3">
        <input name="name" placeholder="اسم المنتج" className="rounded-lg border p-2" required />
        <input name="slug" placeholder="slug" className="rounded-lg border p-2" required />
        <input name="shortDescription" placeholder="وصف مختصر" className="rounded-lg border p-2" required />
        <input name="description" placeholder="وصف كامل" className="rounded-lg border p-2" required />
        <input name="duration" placeholder="المدة" className="rounded-lg border p-2" required />
        <input name="planName" placeholder="الخطة" className="rounded-lg border p-2" required />
        <input name="basePrice" type="number" placeholder="السعر" className="rounded-lg border p-2" required />
        <input name="salePrice" type="number" placeholder="سعر العرض" className="rounded-lg border p-2" required />
        <select name="categoryId" className="rounded-lg border p-2" required>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <button className="rounded-lg bg-teal-700 px-4 py-2 text-white">إضافة منتج</button>
      </form>
      <div className="card-premium overflow-hidden">
        <table className="w-full text-sm"><thead className="bg-slate-50"><tr><th className="p-3">الاسم</th><th>التصنيف</th><th>الحالة</th><th></th></tr></thead><tbody>
          {products.map((p) => <tr key={p.id} className="border-t"><td className="p-3">{p.name}</td><td>{p.category.name}</td><td>{p.active ? "ظاهر" : "مخفي"}</td><td><form action={toggleProduct}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="active" value={String(p.active)} /><button className="text-teal-700">تغيير الحالة</button></form></td></tr>)}
        </tbody></table>
      </div>
    </div>
  );
}
