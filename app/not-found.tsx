import Link from "next/link";

export default function NotFound() {
  return <div className="card-premium p-8 text-center"><h1 className="text-3xl font-bold">404</h1><p>الصفحة غير موجودة</p><Link href="/" className="text-teal-700">العودة للرئيسية</Link></div>;
}
