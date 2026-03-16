export function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white">
      <div className="container-padded py-8 text-sm text-slate-600 grid gap-2 md:grid-cols-3">
        <p>© {new Date().getFullYear()} NEWFLIX STORE - جميع الحقوق محفوظة</p>
        <p>متجر رقمي احترافي للاشتراكات والأدوات الذكية</p>
        <p className="md:text-left">الدعم: support@newflixstore.com</p>
      </div>
    </footer>
  );
}
