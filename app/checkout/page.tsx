"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/use-cart";

export default function CheckoutPage() {
  const { items, total, setItems } = useCart();
  const [notes, setNotes] = useState("");
  const router = useRouter();

  async function submit() {
    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, total, notes }) });
    if (!res.ok) return alert("فشل إنشاء الطلب");
    setItems([]);
    router.push("/order-success");
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">إتمام الطلب</h1>
      <div className="card-premium p-4">عدد المنتجات: {items.length} | الإجمالي: {total} ريال</div>
      <textarea className="w-full rounded-xl border p-3" placeholder="ملاحظات إضافية" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button onClick={submit} className="rounded-xl bg-teal-700 px-5 py-2 text-white">تأكيد الطلب</button>
    </div>
  );
}
