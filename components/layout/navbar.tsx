import Link from "next/link";
import { auth } from "@/lib/auth";

const links = [
  ["/", "الرئيسية"],
  ["/products", "المنتجات"],
  ["/categories", "التصنيفات"],
  ["/faq", "الأسئلة الشائعة"],
  ["/contact", "تواصل معنا"]
];

export async function Navbar() {
  const session = await auth();
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-padded flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-teal-700">NEWFLIX STORE</Link>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="transition hover:text-teal-700">{label}</Link>
          ))}
        </nav>
        <div className="flex gap-3 text-sm">
          <Link href="/cart">السلة</Link>
          {session?.user ? (
            <>
              <Link href="/account">حسابي</Link>
              {session.user.role === "ADMIN" && <Link href="/admin">الإدارة</Link>}
            </>
          ) : (
            <Link href="/login" className="rounded-lg bg-teal-700 px-3 py-1 text-white">تسجيل الدخول</Link>
          )}
        </div>
      </div>
    </header>
  );
}
