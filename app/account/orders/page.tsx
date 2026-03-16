import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, orderStatusMap } from "@/lib/utils";

export default async function MyOrdersPage() {
  const session = await auth();
  const orders = await prisma.order.findMany({ where: { userId: session!.user.id }, include: { items: { include: { product: true } } }, orderBy: { createdAt: "desc" } });
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">طلباتي</h1>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="card-premium p-4">
            <p>رقم الطلب: {o.id}</p>
            <p>الحالة: {orderStatusMap[o.status]}</p>
            <p>الإجمالي: {formatPrice(o.totalAmount)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
