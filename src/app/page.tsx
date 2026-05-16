import { prisma } from "@/lib/prisma";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { StatusChart } from "@/components/dashboard/status-chart";
import { RecentReminders } from "@/components/dashboard/recent-reminders";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, ArrowRight, AlertTriangle } from "lucide-react";

type InvoiceSummary = {
  status: string;
  amount: number;
};

async function getDashboardStats() {
  await prisma.invoice.updateMany({
    where: {
      status: { in: ["PENDING", "REMINDER_SENT"] },
      dueDate: { lt: new Date() },
    },
    data: { status: "OVERDUE" },
  });

  const [invoices, recentReminders] = await Promise.all([
    prisma.invoice.findMany({ select: { status: true, amount: true } }),
    prisma.reminder.findMany({
      take: 5,
      orderBy: { sentAt: "desc" },
      include: {
        invoice: { select: { id: true, customerName: true, amount: true } },
      },
    }),
  ]);

  const totalUnpaid = (invoices as InvoiceSummary[])
    .filter((i) => i.status !== "PAID")
    .reduce((sum: number, i) => sum + i.amount, 0);

  const statusBreakdown = ["PENDING", "PAID", "OVERDUE", "REMINDER_SENT"].map(
    (status) => ({
      status,
      count: (invoices as InvoiceSummary[]).filter((i) => i.status === status).length,
      amount: (invoices as InvoiceSummary[])
        .filter((i) => i.status === status)
        .reduce((sum: number, i) => sum + i.amount, 0),
    })
  );

  return {
    totalInvoices: invoices.length,
    totalUnpaid,
    totalOverdue: (invoices as InvoiceSummary[]).filter((i) => i.status === "OVERDUE").length,
    totalPaid: (invoices as InvoiceSummary[]).filter((i) => i.status === "PAID").length,
    recentReminders: recentReminders.map((r: typeof recentReminders[0]) => ({
        id: r.id,
        invoiceId: r.invoiceId,
        sentAt: r.sentAt.toISOString(),
        invoice: r.invoice,
      })),
    statusBreakdown,
  };
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 sm:text-2xl">Dashboard</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Overview of your invoices and payments</p>
        </div>
        <Link href="/invoices/new">
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New Invoice
          </Button>
        </Link>
      </div>

      {stats.totalOverdue > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm">
          <AlertTriangle className="h-4 w-4 flex-shrink-0 text-red-600" />
          <span className="text-red-800">
            <strong>{stats.totalOverdue} invoice{stats.totalOverdue > 1 ? "s are" : " is"} overdue.</strong>{" "}
            <Link href="/invoices?status=OVERDUE" className="underline hover:no-underline">
              View overdue invoices →
            </Link>
          </span>
        </div>
      )}

      <StatsCards stats={stats} />

      {stats.totalInvoices === 0 && (
        <Card className="p-12 text-center">
          <p className="text-zinc-500 text-sm mb-4">No invoices yet. Create your first invoice to get started.</p>
          <Link href="/invoices/new"><Button>Create Invoice</Button></Link>
        </Card>
      )}

      {stats.totalInvoices > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <StatusChart breakdown={stats.statusBreakdown} />
          <RecentReminders reminders={stats.recentReminders} />
        </div>
      )}

      {stats.totalInvoices > 0 && (
        <div className="flex justify-end">
          <Link href="/invoices" className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
            View all invoices <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}