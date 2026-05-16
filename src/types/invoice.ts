import type { InvoiceStatus } from "@/lib/utils";
export type { InvoiceStatus };

export interface Reminder {
  id: string;
  invoiceId: string;
  sentAt: string;
}

export interface Invoice {
  id: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  reminders: Reminder[];
}

export interface DashboardStats {
  totalInvoices: number;
  totalUnpaid: number;
  totalOverdue: number;
  totalPaid: number;
  recentReminders: Array<{
    id: string;
    sentAt: string;
    invoice: Pick<Invoice, "id" | "customerName" | "amount">;
  }>;
  statusBreakdown: Array<{
    status: string;
    count: number;
    amount: number;
  }>;
}