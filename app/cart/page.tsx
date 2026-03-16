"use client";

import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, setItems, total } = useCart();

  const remove = (id: string) => setItems(items.filter((i) => i.id !== id));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">سلة المشتريات</h1>
      {!items.length ? (
        <div className="card-premium p-8 text-center">السلة فارغة حاليًا</div>
      ) : (
        <>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="card-premium p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-600">الكمية: {item.quantity}</p>
                </div>
                <div className="text-left">
                  <p>{formatPrice(item.price * item.quantity)}</p>
                  <button onClick={() => remove(item.id)} className="text-red-600 text-sm">حذف</button>
                </div>
              </div>
            ))}
          </div>
          <div className="card-premium p-4 flex items-center justify-between">
            <p className="font-bold">الإجمالي: {formatPrice(total)}</p>
            <Link href="/checkout" className="rounded-lg bg-teal-700 px-4 py-2 text-white">إتمام الطلب</Link>
          </div>
        </>
      )}
    </div>
  );
}
