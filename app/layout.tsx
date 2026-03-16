import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "NEWFLIX STORE",
  description: "متجر اشتراكات رقمية احترافي"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar />
        <main className="min-h-[calc(100vh-180px)] container-padded py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
