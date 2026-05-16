import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.invoice.createMany({
    data: [
      { customerName: "Acme Corp", customerEmail: "billing@acme.com", amount: 5000, dueDate: new Date("2026-04-01"), status: "OVERDUE" },
      { customerName: "Stripe Inc", customerEmail: "ap@stripe.com", amount: 12500, dueDate: new Date("2026-06-15"), status: "PENDING" },
      { customerName: "Notion HQ", customerEmail: "finance@notion.so", amount: 3200, dueDate: new Date("2026-03-10"), status: "PAID" },
      { customerName: "Vercel Ltd", customerEmail: "invoices@vercel.com", amount: 8900, dueDate: new Date("2026-05-30"), status: "REMINDER_SENT" },
      { customerName: "Linear App", customerEmail: "billing@linear.app", amount: 2100, dueDate: new Date("2026-06-01"), status: "PENDING" },
    ],
  });
  console.log("✅ Seeded!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
