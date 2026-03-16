"use client";

export function AddToCartButton({ product }: { product: any }) {
  function add() {
    const raw = localStorage.getItem("newflix-cart");
    const items = raw ? JSON.parse(raw) : [];
    const existing = items.find((i: any) => i.id === product.id);
    if (existing) existing.quantity += 1;
    else items.push({ id: product.id, name: product.name, price: product.salePrice ?? product.basePrice, quantity: 1, slug: product.slug });
    localStorage.setItem("newflix-cart", JSON.stringify(items));
    alert("تمت إضافة المنتج إلى السلة");
  }

  return <button onClick={add} className="rounded-xl bg-teal-700 px-5 py-2 text-white">إضافة إلى السلة</button>;
}
