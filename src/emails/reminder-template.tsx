interface ReminderEmailProps {
    customerName: string;
    amount: number;
    dueDate: string;
    invoiceId: string;
    notes?: string | null;
  }
  
  export function getReminderEmailHtml({
    customerName,
    amount,
    dueDate,
    invoiceId,
    notes,
  }: ReminderEmailProps): string {
    const formattedAmount = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  
    return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Payment Reminder</title>
  </head>
  <body style="margin:0;padding:0;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
      <tr>
        <td align="center">
          <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
            <tr>
              <td style="background:#18181b;padding:32px 40px;">
                <p style="margin:0;color:#ffffff;font-size:20px;font-weight:600;">PayRemind</p>
                <p style="margin:4px 0 0;color:#a1a1aa;font-size:13px;">Payment Reminder</p>
              </td>
            </tr>
            <tr>
              <td style="padding:40px;">
                <p style="margin:0 0 8px;color:#71717a;font-size:14px;">Hello,</p>
                <h1 style="margin:0 0 24px;color:#18181b;font-size:24px;font-weight:600;">
                  ${customerName}, you have an outstanding invoice
                </h1>
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;border-radius:8px;margin-bottom:28px;">
                  <tr>
                    <td style="padding:24px;">
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="color:#71717a;font-size:13px;padding-bottom:8px;">Invoice ID</td>
                          <td align="right" style="color:#18181b;font-size:13px;font-family:monospace;padding-bottom:8px;">#${invoiceId.slice(-8).toUpperCase()}</td>
                        </tr>
                        <tr>
                          <td style="color:#71717a;font-size:13px;padding-bottom:8px;">Amount Due</td>
                          <td align="right" style="color:#18181b;font-size:22px;font-weight:700;">${formattedAmount}</td>
                        </tr>
                        <tr>
                          <td style="color:#71717a;font-size:13px;">Due Date</td>
                          <td align="right" style="color:#dc2626;font-size:13px;font-weight:600;">${dueDate}</td>
                        </tr>
                        ${notes ? `
                        <tr>
                          <td colspan="2" style="padding-top:16px;border-top:1px solid #e4e4e7;color:#71717a;font-size:13px;">
                            <em>${notes}</em>
                          </td>
                        </tr>` : ""}
                      </table>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 28px;color:#52525b;font-size:14px;line-height:1.6;">
                  This is a friendly reminder that the above payment is due.
                  Please arrange payment at your earliest convenience.
                  If you have already paid, please disregard this message.
                </p>
                <p style="margin:0;color:#71717a;font-size:13px;">
                  If you have any questions, please reply to this email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="background:#f4f4f5;padding:20px 40px;">
                <p style="margin:0;color:#a1a1aa;font-size:12px;">
                  This is an automated reminder from PayRemind.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
    `.trim();
  }