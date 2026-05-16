export const revalidate = 0;

import { prisma } from "@/lib/prisma";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { StatusChart } from "@/components/dashboard/status-chart";
import { RecentReminders } from "@/components/dashboard/recent-reminders";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function DashboardPage() {
  const [invoices, reminders] = await Promise.all([
    prisma.invoice.findMany({ include: { _count: { select: { reminders: true } } } }),
    prisma.reminder.findMany({ include: { invoice: true }, orderBy: { sentAt: "desc" }, take: 5 }),
  ]);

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
      <StatsCards invoices={invoices} />
      <div className="grid gap-6 md:grid-cols-2">
        <StatusChart invoices={invoices} />
        <RecentReminders reminders={reminders} />
      </div>
    </div>
  );
}
