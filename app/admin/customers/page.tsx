import { prisma } from "@/lib/prisma";

export default async function AdminCustomers() {
  const customers = await prisma.user.findMany({ include: { _count: { select: { orders: true } } }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4"><h1 className="text-2xl font-bold">العملاء</h1>
      <div className="card-premium overflow-hidden"><table className="w-full text-sm"><thead className="bg-slate-50"><tr><th className="p-3">الاسم</th><th>البريد</th><th>الدور</th><th>الطلبات</th></tr></thead><tbody>{customers.map((c) => <tr key={c.id} className="border-t"><td className="p-3">{c.name}</td><td>{c.email}</td><td>{c.role === "ADMIN" ? "مدير" : "عميل"}</td><td>{c._count.orders}</td></tr>)}</tbody></table></div>
    </div>
  );
}
