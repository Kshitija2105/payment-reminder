"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { DashboardStats } from "@/types/invoice";

const COLORS: Record<string, string> = {
  PENDING: "#eab308",
  PAID: "#22c55e",
  OVERDUE: "#ef4444",
  REMINDER_SENT: "#3b82f6",
};

const LABELS: Record<string, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  OVERDUE: "Overdue",
  REMINDER_SENT: "Reminded",
};

export function StatusChart({ breakdown }: { breakdown: DashboardStats["statusBreakdown"] }) {
  const data = breakdown.filter((d) => d.count > 0).map((d) => ({ ...d, name: LABELS[d.status] || d.status }));

  if (data.length === 0) {
    return (
      <Card className="p-5">
        <p className="text-sm font-medium text-zinc-700 mb-4">Invoice Breakdown</p>
        <div className="flex h-40 items-center justify-center text-zinc-400 text-sm">No data yet</div>
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <p className="text-sm font-medium text-zinc-700 mb-4">Invoice Breakdown</p>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={70} strokeWidth={2}>
            {data.map((entry) => (
              <Cell key={entry.status} fill={COLORS[entry.status] || "#94a3b8"} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name, props) => [`${value} invoices · ${formatCurrency(props.payload.amount)}`, name]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}