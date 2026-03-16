import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const body = await req.json();
  const exists = await prisma.user.findUnique({ where: { email: body.email } });
  if (exists) return NextResponse.json({ error: "البريد مستخدم" }, { status: 400 });
  const hash = await bcrypt.hash(body.password, 10);
  const user = await prisma.user.create({ data: { name: body.name, email: body.email, passwordHash: hash } });
  return NextResponse.json({ id: user.id });
}
