import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("ar-SA", { style: "currency", currency: "SAR", maximumFractionDigits: 0 }).format(price);
}

export const orderStatusMap = {
  NEW: "جديد",
  PROCESSING: "قيد المعالجة",
  COMPLETED: "مكتمل",
  CANCELED: "ملغي"
} as const;
