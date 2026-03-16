import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const body = await req.json();
  const items = body.items ?? [];
  if (!items.length) return NextResponse.json({ error: "السلة فارغة" }, { status: 400 });

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      totalAmount: body.total,
      notes: body.notes,
      items: { create: items.map((item: any) => ({ productId: item.id, quantity: item.quantity, price: item.price })) }
    }
  });

  return NextResponse.json({ id: order.id });
}
