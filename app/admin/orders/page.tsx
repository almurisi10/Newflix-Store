import { prisma } from "@/lib/prisma";
import { orderStatusMap } from "@/lib/utils";
import { revalidatePath } from "next/cache";

async function updateStatus(formData: FormData) {
  "use server";
  await prisma.order.update({ where: { id: String(formData.get("id")) }, data: { status: formData.get("status") as any } });
  revalidatePath("/admin/orders");
}

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({ include: { user: true, items: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4"><h1 className="text-2xl font-bold">إدارة الطلبات</h1>
      <div className="card-premium overflow-hidden"><table className="w-full text-sm"><thead className="bg-slate-50"><tr><th className="p-3">العميل</th><th>الإجمالي</th><th>الحالة</th><th>تحديث</th></tr></thead><tbody>
        {orders.map((o) => <tr key={o.id} className="border-t"><td className="p-3">{o.user.name}</td><td>{o.totalAmount}</td><td>{orderStatusMap[o.status]}</td><td><form action={updateStatus} className="flex gap-2"><input type="hidden" name="id" value={o.id} /><select name="status" className="border rounded"><option value="NEW">جديد</option><option value="PROCESSING">قيد المعالجة</option><option value="COMPLETED">مكتمل</option><option value="CANCELED">ملغي</option></select><button className="text-teal-700">حفظ</button></form></td></tr>)}
      </tbody></table></div>
    </div>
  );
}
