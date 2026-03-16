# NEWFLIX STORE

تطبيق تجارة إلكترونية عربي (RTL) لبيع الاشتراكات الرقمية.

## التنفيذ المرحلي
1. **Phase 1:** إعداد Next.js + Tailwind + RTL + تصميم أساسي.
2. **Phase 2:** Prisma + NextAuth + أدوار المستخدم + الأدوات الخلفية.
3. **Phase 3:** واجهة المتجر العامة (الرئيسية، المنتجات، التصنيفات، البحث، الصفحات التعريفية).
4. **Phase 4:** السلة وإتمام الطلب وتخزين الطلبات.
5. **Phase 5:** حساب المستخدم + طلباتي.
6. **Phase 6:** لوحة إدارة كاملة (منتجات، تصنيفات، طلبات، عملاء، تحليلات، إعدادات).
7. **Phase 7:** Seed عربي واقعي (منتجات وخدمات NEWFLIX).
8. **Phase 8:** تحسينات واجهة، حالات فارغة، جداول مصقولة، RTL متكامل.
9. **Phase 9:** جاهزية نهائية وتشغيل الإنتاج.

## التقنيات
- Next.js App Router + TypeScript
- Tailwind CSS
- Prisma ORM + SQLite (قابل للتبديل إلى PostgreSQL)
- NextAuth (Credentials)
- Recharts
- Zod + React Hook Form (مهيأ وقابل للتوسعة)

## الحسابات الافتراضية
- المدير: `admin@newflixstore.com` / `Admin12345!`
- عميل: `customer@newflixstore.com` / `Customer12345!`

## التشغيل
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

## الإنتاج
```bash
npm run build
npm run start
```
