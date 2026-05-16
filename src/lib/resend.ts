import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY environment variable");
}

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendReminderEmail(invoice: {
  customerName: string;
  customerEmail: string;
  amount: number;
  dueDate: Date;
}) {
  await resend.emails.send({
    from: "Payment Reminder <onboarding@resend.dev>",
    to: invoice.customerEmail,
    subject: `Payment Reminder: Invoice due ${new Date(invoice.dueDate).toLocaleDateString()}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px;">
        <h2 style="color:#111;">Payment Reminder</h2>
        <p>Hi ${invoice.customerName},</p>
        <p>This is a friendly reminder that your invoice of <strong>$${invoice.amount.toFixed(2)}</strong> was due on <strong>${new Date(invoice.dueDate).toLocaleDateString()}</strong>.</p>
        <p>Please arrange payment at your earliest convenience.</p>
        <br/>
        <p style="color:#888;font-size:13px;">This is an automated reminder.</p>
      </div>
    `,
  });
}
