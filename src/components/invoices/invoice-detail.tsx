"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { DeleteDialog } from "./delete-dialog";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Mail, CheckCircle, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";



type InvoiceProps = {
    id: string;
    customerName: string;
    customerEmail: string;
    amount: number;
    dueDate: string;
    createdAt: string;
    status: "PENDING" | "PAID" | "OVERDUE" | "REMINDER_SENT";
    notes?: string | null;
    reminders: { id: string; sentAt: string; invoiceId: string }[];
  };
  
  export function InvoiceDetail({ invoice }: { invoice: InvoiceProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  async function markPaid() {
    setLoading("paid");
    try {
      await fetch(`/api/invoices/${invoice.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PAID" }),
      });
      toast.success("Invoice marked as paid");
      router.refresh();
    } catch {
      toast.error("Failed to update invoice");
    } finally {
      setLoading(null);
    }
  }

  async function sendReminder() {
    setLoading("reminder");
    try {
      const res = await fetch(`/api/invoices/${invoice.id}/remind`, {
        method: "POST",
      });
      if (!res.ok) throw new Error();
      toast.success("Reminder sent successfully");
      router.refresh();
    } catch {
      toast.error("Failed to send reminder");
    } finally {
      setLoading(null);
    }
  }

  async function deleteInvoice() {
    try {
      await fetch(`/api/invoices/${invoice.id}`, { method: "DELETE" });
      toast.success("Invoice deleted");
      router.push("/invoices");
    } catch {
      toast.error("Failed to delete invoice");
    }
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5 sm:col-span-2 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">Customer</p>
              <p className="font-semibold text-zinc-900 text-lg">{invoice.customerName}</p>
              <p className="text-sm text-zinc-500">{invoice.customerEmail}</p>
            </div>
            <StatusBadge status={invoice.status as "PENDING" | "PAID" | "OVERDUE" | "REMINDER_SENT"} />
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 pt-4">
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">Amount</p>
              <p className="text-2xl font-bold text-zinc-900">{formatCurrency(invoice.amount)}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">Due Date</p>
              <p className="font-medium text-zinc-900">{formatDate(invoice.dueDate)}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">Created</p>
              <p className="text-sm text-zinc-600">{formatDate(invoice.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">Reminders Sent</p>
              <p className="text-sm text-zinc-600">{invoice.reminders.length}</p>
            </div>
          </div>

          {invoice.notes && (
            <div className="border-t border-zinc-100 pt-4">
              <p className="text-xs text-zinc-500 mb-1">Notes</p>
              <p className="text-sm text-zinc-700">{invoice.notes}</p>
            </div>
          )}
        </Card>

        <div className="space-y-3">
          <Card className="p-4 space-y-2">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Actions</p>
            {invoice.status !== "PAID" && (
              <Button
                className="w-full gap-2"
                onClick={sendReminder}
                disabled={!!loading}
                variant="outline"
              >
                <Mail className="h-4 w-4" />
                {loading === "reminder" ? "Sending..." : "Send Reminder"}
              </Button>
            )}
            {invoice.status !== "PAID" && (
              <Button
                className="w-full gap-2"
                onClick={markPaid}
                disabled={!!loading}
              >
                <CheckCircle className="h-4 w-4" />
                {loading === "paid" ? "Updating..." : "Mark as Paid"}
              </Button>
            )}
            <Link href={`/invoices/${invoice.id}/edit`} className="block">
              <Button variant="outline" className="w-full gap-2">
                <Pencil className="h-4 w-4" />
                Edit Invoice
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => setShowDelete(true)}
            >
              <Trash2 className="h-4 w-4" />
              Delete Invoice
            </Button>
          </Card>

          {invoice.reminders.length > 0 && (
            <Card className="p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wide mb-3">
                Reminder History
              </p>
              <div className="space-y-2">
                {invoice.reminders.map((r, i) => (
                  <div key={r.id} className="flex items-center gap-2 text-sm text-zinc-600">
                    <Mail className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Reminder {invoice.reminders.length - i}</span>
                    <span className="ml-auto text-xs text-zinc-400">{formatDate(r.sentAt)}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      <DeleteDialog
  open={showDelete}
  onOpenChange={setShowDelete}
  onConfirm={deleteInvoice}
  customerName={invoice.customerName}
/>
    </>
  );
}