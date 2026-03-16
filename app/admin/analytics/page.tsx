import { prisma } from "@/lib/prisma";
import { SalesChart } from "@/components/admin/sales-chart";

export default async function AnalyticsPage() {
  const orders = await prisma.order.findMany({ include: { items: true } });
  const data = orders.slice(0, 7).map((o, idx) => ({ name: `طلب ${idx + 1}`, value: o.totalAmount }));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">التحليلات</h1>
      <div className="card-premium p-4"><SalesChart data={data} /></div>
    </div>
  );
}
