import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboard() {
  const [products, orders, users] = await Promise.all([prisma.product.count(), prisma.order.findMany({ include: { items: true } }), prisma.user.count()]);
  const revenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">نظرة عامة</h1>
      <div className="grid gap-4 md:grid-cols-4">
        <div className="card-premium p-4"><p>إجمالي المنتجات</p><p className="text-2xl font-bold">{products}</p></div>
        <div className="card-premium p-4"><p>إجمالي الطلبات</p><p className="text-2xl font-bold">{orders.length}</p></div>
        <div className="card-premium p-4"><p>إجمالي العملاء</p><p className="text-2xl font-bold">{users}</p></div>
        <div className="card-premium p-4"><p>الإيرادات</p><p className="text-2xl font-bold">{formatPrice(revenue)}</p></div>
      </div>
    </div>
  );
}
