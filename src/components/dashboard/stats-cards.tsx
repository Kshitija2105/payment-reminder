import { FileText, DollarSign, AlertTriangle, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { DashboardStats } from "@/types/invoice";

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    { label: "Total Invoices", value: stats.totalInvoices, icon: FileText, color: "text-zinc-600", bg: "bg-zinc-100", format: "number" as const },
    { label: "Unpaid Amount", value: stats.totalUnpaid, icon: DollarSign, color: "text-blue-600", bg: "bg-blue-50", format: "currency" as const },
    { label: "Overdue", value: stats.totalOverdue, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50", format: "number" as const },
    { label: "Paid", value: stats.totalPaid, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50", format: "number" as const },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {cards.map((card) => (
        <Card key={card.label} className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-500 sm:text-sm">{card.label}</p>
              <p className="mt-1 text-xl font-bold text-zinc-900 sm:text-2xl truncate">
                {card.format === "currency" ? formatCurrency(card.value as number) : card.value}
              </p>
            </div>
            <div className={`rounded-lg p-2 ${card.bg} flex-shrink-0`}>
              <card.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${card.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}