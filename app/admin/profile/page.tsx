import { auth } from "@/lib/auth";

export default async function AdminProfilePage() {
  const session = await auth();
  return <div className="card-premium p-6"><h1 className="text-2xl font-bold mb-2">الملف الشخصي</h1><p>الاسم: {session?.user.name}</p><p>البريد: {session?.user.email}</p><p>الصلاحية: مدير</p></div>;
}
