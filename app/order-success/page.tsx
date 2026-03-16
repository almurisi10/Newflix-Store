import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="card-premium p-8 text-center space-y-3">
      <h1 className="text-2xl font-bold text-teal-700">تم استلام طلبك بنجاح</h1>
      <p>سيتم التواصل معك قريبًا لتسليم تفاصيل الاشتراك الرقمي.</p>
      <Link className="inline-block rounded-xl bg-teal-700 px-4 py-2 text-white" href="/products">العودة للتسوق</Link>
    </div>
  );
}
