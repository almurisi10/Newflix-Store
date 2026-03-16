import { PrismaClient, Role, OrderStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
  await prisma.storeSettings.deleteMany();
  await prisma.fAQ.deleteMany();

  const adminPassword = await bcrypt.hash("Admin12345!", 10);
  const customerPassword = await bcrypt.hash("Customer12345!", 10);

  const admin = await prisma.user.create({
    data: {
      name: "مدير المتجر",
      email: "admin@newflixstore.com",
      passwordHash: adminPassword,
      role: Role.ADMIN,
      phone: "+966500000001"
    }
  });

  const customer = await prisma.user.create({
    data: {
      name: "عميل تجريبي",
      email: "customer@newflixstore.com",
      passwordHash: customerPassword,
      role: Role.CUSTOMER,
      phone: "+966500000002"
    }
  });

  const entertainment = await prisma.category.create({ data: { name: "اشتراكات الترفيه", slug: "entertainment", description: "أفضل منصات الترفيه" } });
  const smart = await prisma.category.create({ data: { name: "الأدوات الذكية", slug: "smart-tools", description: "أدوات الذكاء الاصطناعي" } });
  const sports = await prisma.category.create({ data: { name: "الاشتراكات الرياضية", slug: "sports", description: "منصات بث رياضي" } });

  const products = await Promise.all([
    prisma.product.create({ data: { name: "اشتراك نتفلكس 4K - شهر", slug: "netflix-4k-month", shortDescription: "جودة فائقة مع 4 شاشات", description: "اشتراك نتفلكس 4K لمدة شهر كامل مع تفعيل سريع ودعم فني متواصل.", image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85", duration: "شهر", planName: "4K", productType: "Digital Subscription", basePrice: 69, salePrice: 55, featured: true, categoryId: entertainment.id, deliveryNotes: "يتم التسليم خلال 30 دقيقة." } }),
    prisma.product.create({ data: { name: "اشتراك شاهد VIP - 6 أشهر", slug: "shahid-vip-6m", shortDescription: "مسلسلات وأفلام عربية", description: "اشتراك شاهد VIP لمدة 6 أشهر بجودة ممتازة ومشاهدة بدون إعلانات.", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37", duration: "6 أشهر", planName: "VIP", productType: "Digital Subscription", basePrice: 220, salePrice: 185, featured: true, categoryId: entertainment.id, deliveryNotes: "التفعيل خلال ساعة." } }),
    prisma.product.create({ data: { name: "اشتراك يوتيوب بريميوم - 3 أشهر", slug: "youtube-premium-3m", shortDescription: "مشاهدة بدون إعلانات", description: "يوتيوب بريميوم لمدة 3 أشهر مع تشغيل بالخلفية وتحميل الفيديو.", image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb", duration: "3 أشهر", planName: "Premium", productType: "Digital Subscription", basePrice: 90, salePrice: 75, categoryId: entertainment.id } }),
    prisma.product.create({ data: { name: "اشتراك TOD رياضي - موسم", slug: "tod-season", shortDescription: "تغطية شاملة للبطولات", description: "اشتراك TOD رياضي لمتابعة أهم البطولات العالمية.", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211", duration: "موسم", planName: "Sports", productType: "Digital Subscription", basePrice: 350, salePrice: 299, featured: true, categoryId: sports.id } }),
    prisma.product.create({ data: { name: "اشتراك ChatGPT Plus - شهري", slug: "chatgpt-plus-monthly", shortDescription: "ذكاء اصطناعي متقدم", description: "حساب ChatGPT Plus شهري مناسب لصناع المحتوى ورواد الأعمال.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995", duration: "شهري", planName: "Plus", productType: "Digital Tool", basePrice: 120, salePrice: 99, featured: true, categoryId: smart.id } }),
    prisma.product.create({ data: { name: "اشتراك Canva Pro - مدى الحياة", slug: "canva-pro-lifetime", shortDescription: "تصميم احترافي بلا حدود", description: "Canva Pro مدى الحياة مع مزايا كاملة للتصميم والفرق.", image: "https://images.unsplash.com/photo-1558655146-d09347e92766", duration: "مدى الحياة", planName: "Pro", productType: "Digital Tool", basePrice: 499, salePrice: 349, categoryId: smart.id } })
  ]);

  const order = await prisma.order.create({
    data: {
      userId: customer.id,
      status: OrderStatus.PROCESSING,
      totalAmount: 154,
      items: {
        create: [
          { productId: products[0].id, quantity: 1, price: 55 },
          { productId: products[4].id, quantity: 1, price: 99 }
        ]
      }
    }
  });

  await prisma.storeSettings.create({
    data: {
      storeName: "NEWFLIX STORE",
      supportEmail: "support@newflixstore.com",
      supportPhone: "+966500009999",
      address: "الرياض - المملكة العربية السعودية",
      facebook: "https://facebook.com/newflixstore",
      instagram: "https://instagram.com/newflixstore",
      xAccount: "https://x.com/newflixstore"
    }
  });

  await prisma.fAQ.createMany({
    data: [
      { question: "متى يتم تسليم الاشتراك؟", answer: "عادةً خلال 15 إلى 60 دقيقة بعد تأكيد الطلب." },
      { question: "هل الاشتراكات مضمونة؟", answer: "نعم، جميع الاشتراكات مضمونة مع دعم فني كامل." },
      { question: "هل يمكن الاسترجاع؟", answer: "يمكن طلب الاسترجاع وفق الشروط والأحكام خلال فترة محددة." }
    ]
  });

  console.log(`Seed complete. Admin: ${admin.email}, Sample Order: ${order.id}`);
}

main().finally(() => prisma.$disconnect());
