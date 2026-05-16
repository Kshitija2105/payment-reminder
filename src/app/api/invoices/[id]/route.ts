import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { InvoiceSchema } from "@/lib/validations";
import { parseISO } from "date-fns";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: (await params).id },
      include: { reminders: { orderBy: { sentAt: "desc" } } },
    });

    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    return NextResponse.json(invoice);
  } catch (err) {
    console.error("[GET /api/invoices/id]", err);
    return NextResponse.json({ error: "Failed to fetch invoice" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await req.json();

    if (body.status && Object.keys(body).length === 1) {
      const updated = await prisma.invoice.update({
        where: { id: (await params).id },
        data: { status: body.status },
        include: { reminders: { orderBy: { sentAt: "desc" } } },
      });
      return NextResponse.json(updated);
    }

    const parsed = InvoiceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.invoice.update({
      where: { id: (await params).id },
      data: {
        customerName: parsed.data.customerName,
        customerEmail: parsed.data.customerEmail,
        amount: parsed.data.amount,
        dueDate: parseISO(parsed.data.dueDate),
        notes: parsed.data.notes || null,
        ...(body.status ? { status: body.status } : {}),
      },
      include: { reminders: { orderBy: { sentAt: "desc" } } },
    });

    return NextResponse.json(updated);
  } catch (err) {
    console.error("[PATCH /api/invoices/id]", err);
    return NextResponse.json({ error: "Failed to update invoice" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await prisma.invoice.delete({ where: { id: (await params).id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/invoices/id]", err);
    return NextResponse.json({ error: "Failed to delete invoice" }, { status: 500 });
  }
}