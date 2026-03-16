import { prisma } from "@/lib/prisma";

export async function getFeaturedProducts() {
  return prisma.product.findMany({ where: { featured: true, active: true }, include: { category: true }, take: 8 });
}

export async function getProducts(query?: string, category?: string) {
  return prisma.product.findMany({
    where: {
      active: true,
      ...(query
        ? {
            OR: [
              { name: { contains: query } },
              { shortDescription: { contains: query } }
            ]
          }
        : {}),
      ...(category ? { category: { slug: category } } : {})
    },
    include: { category: true },
    orderBy: { createdAt: "desc" }
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({ where: { slug }, include: { category: true } });
}
