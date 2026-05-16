import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.reminder.deleteMany();
  await prisma.invoice.deleteMany();

  const today = new Date();
  const addDays = (d: number) => new Date(today.getTime() + d * 86400000);
  const subDays = (d: number) => new Date(today.getTime() - d * 86400000);

  const invoices = [
    { customerName: "Acme Corp", customerEmail: "billing@acme.com", amount: 45000, dueDate: subDays(10), status: "OVERDUE", notes: "Website redesign - Phase 1" },
    { customerName: "Globex Industries", customerEmail: "accounts@globex.com", amount: 12000, dueDate: addDays(5), status: "PENDING", notes: "Monthly retainer - May" },
    { customerName: "Initech Solutions", customerEmail: "finance@initech.com", amount: 87500, dueDate: addDays(14), status: "REMINDER_SENT", notes: "API integration project" },
    { customerName: "Umbrella Corp", customerEmail: "ap@umbrella.com", amount: 33000, dueDate: subDays(30), status: "PAID" },
    { customerName: "Stark Industries", customerEmail: "tony@stark.com", amount: 150000, dueDate: subDays(5), status: "OVERDUE", notes: "Consulting - Q1 2026" },
    { customerName: "Wayne Enterprises", customerEmail: "bruce@wayne.com", amount: 66000, dueDate: addDays(20), status: "PENDING" },
  ];

  for (const data of invoices) {
    const inv = await prisma.invoice.create({ data });
    if (inv.status === "REMINDER_SENT") {
      await prisma.reminder.create({
        data: { invoiceId: inv.id, sentAt: subDays(2) },
      });
    }
  }

  console.log("✅ Seed complete — 6 invoices created");
}

main().catch(console.error).finally(() => prisma.$disconnect());