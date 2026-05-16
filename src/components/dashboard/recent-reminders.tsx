import { Bell } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { DashboardStats } from "@/types/invoice";
import Link from "next/link";

export function RecentReminders({ reminders }: { reminders: DashboardStats["recentReminders"] }) {
  return (
    <Card className="p-5">
      <p className="text-sm font-medium text-zinc-700 mb-4">Recent Reminders</p>
      {reminders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Bell className="mb-2 h-8 w-8 text-zinc-300" />
          <p className="text-sm text-zinc-400">No reminders sent yet</p>
        </div>
      ) : (
        <ul className="divide-y divide-zinc-100">
          {reminders.map((r) => (
            <li key={r.id} className="py-3 first:pt-0 last:pb-0">
              <Link
                href={`/invoices/${r.invoice.id}`}
                className="flex items-center justify-between gap-3 hover:opacity-75 transition-opacity"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-800">
                    {r.invoice.customerName}
                  </p>
                  <p className="text-xs text-zinc-400">{formatDate(r.sentAt)}</p>
                </div>
                <span className="text-sm font-semibold text-zinc-700 flex-shrink-0">
                  {formatCurrency(r.invoice.amount)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}