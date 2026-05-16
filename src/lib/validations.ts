import { z } from "zod";

export const InvoiceSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  customerEmail: z.string().email("Please enter a valid email address"),
  amount: z.coerce.number().min(0.01, "Amount must be greater than 0").max(10_000_000, "Amount seems too large"),
  dueDate: z.string().min(1, "Due date is required"),
  notes: z.string().max(500, "Notes too long").optional(),
});

export type InvoiceFormValues = z.infer<typeof InvoiceSchema>;

export const VALID_STATUSES = ["OVERDUE", "PAID", "PENDING", "REMINDER_SENT"] as const;