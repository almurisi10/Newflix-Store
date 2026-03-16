"use client";

import { useEffect, useMemo, useState } from "react";

export type CartItem = { id: string; name: string; price: number; quantity: number; slug: string };

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("newflix-cart");
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("newflix-cart", JSON.stringify(items));
  }, [items]);

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return { items, setItems, total };
}
