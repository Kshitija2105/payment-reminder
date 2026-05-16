import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO } from "date-fns";

export type InvoiceStatus = "PENDING" | "PAID" | "OVERDUE" | "REMINDER_SENT";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM d, yyyy");
}

export function isOverdue(dueDate: string | Date, status: InvoiceStatus): boolean {
  if (status === "PAID") return false;
  const d = typeof dueDate === "string" ? parseISO(dueDate) : dueDate;
  return new Date() > d;
}

export const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    color: "text-yellow-700",
    bg: "bg-yellow-50 border-yellow-200",
  },
  PAID: {
    label: "Paid",
    color: "text-green-700",
    bg: "bg-green-50 border-green-200",
  },
  OVERDUE: {
    label: "Overdue",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
  },
  REMINDER_SENT: {
    label: "Reminder Sent",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
} as const;