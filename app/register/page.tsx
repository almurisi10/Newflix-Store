"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
    if (res.ok) router.push("/login");
    else alert("تعذر إنشاء الحساب");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md card-premium p-6 space-y-3">
      <h1 className="text-2xl font-bold">إنشاء حساب جديد</h1>
      <input className="w-full rounded-xl border p-3" value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم الكامل" required />
      <input className="w-full rounded-xl border p-3" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required />
      <input className="w-full rounded-xl border p-3" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="كلمة المرور" required />
      <button className="w-full rounded-xl bg-teal-700 py-2 text-white">تسجيل</button>
    </form>
  );
}
