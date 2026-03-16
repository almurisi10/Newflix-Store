import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AccountPage() {
  const session = await auth();
  const user = await prisma.user.findUnique({ where: { id: session!.user.id } });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">حسابي</h1>
      <div className="card-premium p-5">
        <p>الاسم: {user?.name}</p>
        <p>البريد: {user?.email}</p>
        <p>الهاتف: {user?.phone ?? "-"}</p>
      </div>
      <Link href="/account/orders" className="text-teal-700">عرض طلباتي</Link>
    </div>
  );
}
