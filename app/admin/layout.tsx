import Link from "next/link";

const links = [
  ["/admin", "لوحة التحكم"],
  ["/admin/products", "المنتجات"],
  ["/admin/categories", "التصنيفات"],
  ["/admin/orders", "الطلبات"],
  ["/admin/customers", "العملاء"],
  ["/admin/analytics", "التحليلات"],
  ["/admin/settings", "الإعدادات"],
  ["/admin/profile", "الملف الشخصي"]
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-5 md:grid-cols-[250px_1fr]">
      <aside className="card-premium p-4 h-fit">
        <h2 className="font-bold mb-3">إدارة المتجر</h2>
        <nav className="space-y-2 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="block rounded-lg px-3 py-2 hover:bg-slate-100">{label}</Link>
          ))}
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}
