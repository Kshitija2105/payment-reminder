import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { InvoiceSchema } from "@/lib/validations";
import { parseISO, isAfter } from "date-fns";

async function syncOverdueStatuses() {
  await prisma.invoice.updateMany({
    where: {
      status: { in: ["PENDING", "REMINDER_SENT"] },
      dueDate: { lt: new Date() },
    },
    data: { status: "OVERDUE" },
  });
}

export async function GET(req: NextRequest) {
  try {
    await syncOverdueStatuses();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = (searchParams.get("sortOrder") || "desc") as "asc" | "desc";

    const invoices = await prisma.invoice.findMany({
      where: {
        AND: [
          search ? {
            OR: [
              { customerName: { contains: search } },
              { customerEmail: { contains: search } },
            ],
          } : {},
          status && status !== "ALL" ? { status } : {},
        ],
      },
      include: { reminders: { orderBy: { sentAt: "desc" } } },
      orderBy: { [sortBy]: sortOrder },
    });

    return NextResponse.json(invoices);
  } catch (err) {
    console.error("[GET /api/invoices]", err);
    return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = InvoiceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { customerName, customerEmail, amount, dueDate, notes } = parsed.data;
    const dueDateObj = parseISO(dueDate);
    const status = isAfter(new Date(), dueDateObj) ? "OVERDUE" : "PENDING";

    const invoice = await prisma.invoice.create({
      data: {
        customerName,
        customerEmail,
        amount,
        dueDate: dueDateObj,
        status,
        notes: notes || null,
      },
      include: { reminders: true },
    });

    return NextResponse.json(invoice, { status: 201 });
  } catch (err) {
    console.error("[POST /api/invoices]", err);
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 });
  }
}