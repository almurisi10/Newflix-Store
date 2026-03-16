import { prisma } from "@/lib/prisma";

export default async function FAQPage() {
  const faq = await prisma.fAQ.findMany();
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">الأسئلة الشائعة</h1>
      {faq.map((f) => <details key={f.id} className="card-premium p-4"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="mt-2 text-slate-600">{f.answer}</p></details>)}
    </div>
  );
}
