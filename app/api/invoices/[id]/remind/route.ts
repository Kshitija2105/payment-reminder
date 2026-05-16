import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/resend";
import { getReminderEmailHtml } from "@/emails/reminder-template";
import { format } from "date-fns";

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: params.id },
    });

    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    if (invoice.status === "PAID") {
      return NextResponse.json(
        { error: "Cannot send reminder for a paid invoice" },
        { status: 400 }
      );
    }

    const formattedDueDate = format(new Date(invoice.dueDate), "MMMM d, yyyy");

    const { error: emailError } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: invoice.customerEmail,
      subject: `Payment Reminder: ₹${invoice.amount.toLocaleString("en-IN")} due ${formattedDueDate}`,
      html: getReminderEmailHtml({
        customerName: invoice.customerName,
        amount: invoice.amount,
        dueDate: formattedDueDate,
        invoiceId: invoice.id,
        notes: invoice.notes,
      }),
    });

    if (emailError) {
      console.error("[Resend error]", emailError);
      return NextResponse.json(
        { error: "Failed to send email. Check your Resend API key." },
        { status: 500 }
      );
    }

    const [reminder] = await prisma.$transaction([
      prisma.reminder.create({ data: { invoiceId: invoice.id } }),
      prisma.invoice.update({
        where: { id: invoice.id },
        data: { status: "REMINDER_SENT" },
      }),
    ]);

    return NextResponse.json({ success: true, reminderId: reminder.id });
  } catch (err) {
    console.error("[POST /remind]", err);
    return NextResponse.json({ error: "Reminder failed" }, { status: 500 });
  }
}