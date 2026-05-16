import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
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
          invoice: {
            select: { id: true, customerName: true, amount: true },
          },
        },
      }),
    ]);

    const totalUnpaid = invoices
      .filter((i) => i.status !== "PAID")
      .reduce((sum, i) => sum + i.amount, 0);

    const statusBreakdown = ["PENDING", "PAID", "OVERDUE", "REMINDER_SENT"].map(
      (status) => ({
        status,
        count: invoices.filter((i) => i.status === status).length,
        amount: invoices
          .filter((i) => i.status === status)
          .reduce((sum, i) => sum + i.amount, 0),
      })
    );

    return NextResponse.json({
      totalInvoices: invoices.length,
      totalUnpaid,
      totalOverdue: invoices.filter((i) => i.status === "OVERDUE").length,
      totalPaid: invoices.filter((i) => i.status === "PAID").length,
      recentReminders,
      statusBreakdown,
    });
  } catch (err) {
    console.error("[GET /api/dashboard]", err);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}