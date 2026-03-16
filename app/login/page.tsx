"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@newflixstore.com");
  const [password, setPassword] = useState("Admin12345!");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.ok) router.push("/");
    else alert("بيانات الدخول غير صحيحة");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md card-premium p-6 space-y-3">
      <h1 className="text-2xl font-bold">تسجيل الدخول</h1>
      <input className="w-full rounded-xl border p-3" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" />
      <input className="w-full rounded-xl border p-3" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="كلمة المرور" />
      <button className="w-full rounded-xl bg-teal-700 py-2 text-white">دخول</button>
    </form>
  );
}
