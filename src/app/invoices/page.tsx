import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { InvoiceTable } from "@/components/invoices/invoice-table";

async function getInvoices(search: string, status: string) {
  return prisma.invoice.findMany({
    where: {
      AND: [
        search ? {
          OR: [
            { customerName: { contains: search, mode: "insensitive" } },
            { customerEmail: { contains: search, mode: "insensitive" } },
          ],
        } : {},
        status && status !== "ALL" ? { status: status as "PENDING" | "PAID" | "OVERDUE" | "REMINDER_SENT" } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { reminders: true } } },
  });
}

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const status = params.status || "";
  const invoices = await getInvoices(search, status);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900 sm:text-2xl">Invoices</h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            {invoices.length} invoice{invoices.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/invoices/new">
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New Invoice
          </Button>
        </Link>
      </div>
      <InvoiceTable invoices={invoices} />
    </div>
  );
}
