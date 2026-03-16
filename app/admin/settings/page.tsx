import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function saveSettings(formData: FormData) {
  "use server";
  const existing = await prisma.storeSettings.findFirst();
  if (existing) {
    await prisma.storeSettings.update({ where: { id: existing.id }, data: { storeName: String(formData.get("storeName")), supportEmail: String(formData.get("supportEmail")), supportPhone: String(formData.get("supportPhone")), address: String(formData.get("address")) } });
  }
  revalidatePath("/admin/settings");
}

export default async function SettingsPage() {
  const settings = await prisma.storeSettings.findFirst();
  return (
    <form action={saveSettings} className="card-premium p-6 max-w-2xl space-y-3">
      <h1 className="text-2xl font-bold">إعدادات المتجر</h1>
      <input name="storeName" defaultValue={settings?.storeName} className="w-full rounded border p-2" placeholder="اسم المتجر" />
      <input name="supportEmail" defaultValue={settings?.supportEmail} className="w-full rounded border p-2" placeholder="بريد الدعم" />
      <input name="supportPhone" defaultValue={settings?.supportPhone} className="w-full rounded border p-2" placeholder="هاتف الدعم" />
      <input name="address" defaultValue={settings?.address} className="w-full rounded border p-2" placeholder="العنوان" />
      <button className="rounded bg-teal-700 px-4 py-2 text-white">حفظ</button>
    </form>
  );
}
