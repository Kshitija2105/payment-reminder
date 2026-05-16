"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { StatusBadge } from "./status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type Invoice = {
  id: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  dueDate: string | Date;
  status: string;
  createdAt: string | Date;
  _count: { reminders: number };
};

export function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const currentStatus = searchParams.get("status") ?? "ALL";

  const statuses = ["ALL", "PENDING", "PAID", "OVERDUE", "REMINDER_SENT"];

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by name or email..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && updateParams("search", search)}
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => updateParams("status", s)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                currentStatus === s
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {s === "REMINDER_SENT" ? "Reminded" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {invoices.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-sm text-zinc-500">No invoices found.</p>
          <Link href="/invoices/new" className="mt-3 inline-block text-sm text-zinc-900 underline">
            Create your first invoice
          </Link>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50 text-left text-xs font-medium text-zinc-500">
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Reminders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    onClick={() => router.push(`/invoices/${invoice.id}`)}
                    className="cursor-pointer transition-colors hover:bg-zinc-50"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-900">{invoice.customerName}</p>
                      <p className="text-xs text-zinc-500">{invoice.customerEmail}</p>
                    </td>
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      {formatCurrency(invoice.amount)}
                    </td>
                    <td className="px-4 py-3 text-zinc-600">
                      {formatDate(invoice.dueDate)}
                    </td>
                    <td className="px-4 py-3">
                    <StatusBadge status={invoice.status as "PENDING" | "PAID" | "OVERDUE" | "REMINDER_SENT"} />
                    </td>
                    <td className="px-4 py-3 text-zinc-500">
                      {invoice._count.reminders > 0 ? `${invoice._count.reminders} sent` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}