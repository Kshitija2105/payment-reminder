export const revalidate = 0;

import { prisma } from "@/lib/prisma";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { StatusChart } from "@/components/dashboard/status-chart";
import { RecentReminders } from "@/components/dashboard/recent-reminders";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function DashboardPage() {
  const invoices = await prisma.invoice.findMany({ include: { reminders: true } });
  const recentReminders = await prisma.reminder.findMany({
    include: { invoice: { select: { id: true, customerName: true, amount: true } } },
    orderBy: { sentAt: "desc" },
    take: 5,
  });

  const statusBreakdown = ["PENDING","PAID","OVERDUE","REMINDER_SENT"].map(status => ({
    status,
    count: invoices.filter(i => i.status === status).length,
    amount: invoices.filter(i => i.status === status).reduce((s, i) => s + i.amount, 0),
  }));

  const stats = {
    totalInvoices: invoices.length,
    totalUnpaid: invoices.filter(i => i.status !== "PAID").reduce((s, i) => s + i.amount, 0),
    totalOverdue: invoices.filter(i => i.status === "OVERDUE").length,
    totalPaid: invoices.filter(i => i.status === "PAID").length,
    recentReminders: recentReminders.map(r => ({ ...r, sentAt: r.sentAt.toISOString() })),
    statusBreakdown,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 sm:text-2xl">Dashboard</h1>
          <p className="text-sm text-zinc-500">Overview of your invoices and payments</p>
        </div>
        <Link href="/invoices/new">
          <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" />New Invoice</Button>
        </Link>
      </div>
      <StatsCards stats={stats} />
      <div className="grid gap-6 md:grid-cols-2">
        <StatusChart invoices={invoices} />
        <RecentReminders reminders={recentReminders} />
      </div>
    </div>
  );
}
