"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { InvoiceSchema, type InvoiceFormValues } from "@/lib/validations";
import type { Invoice } from "@/types/invoice";
import { format } from "date-fns";

interface InvoiceFormProps {
  invoice?: Invoice;
}

export function InvoiceForm({ invoice }: InvoiceFormProps) {
  const router = useRouter();
  const isEditing = !!invoice;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(InvoiceSchema) as never,
    defaultValues: invoice
      ? {
          customerName: invoice.customerName,
          customerEmail: invoice.customerEmail,
          amount: invoice.amount,
          dueDate: format(new Date(invoice.dueDate), "yyyy-MM-dd"),
          notes: invoice.notes ?? "",
        }
      : {},
  });

  async function onSubmit(data: InvoiceFormValues) {
    try {
      const url = isEditing ? `/api/invoices/${invoice!.id}` : "/api/invoices";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Something went wrong");
      }

      const saved = await res.json();
      toast.success(isEditing ? "Invoice updated" : "Invoice created");
      router.push(`/invoices/${saved.id}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save invoice");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="customerName">Customer Name</Label>
          <Input
            id="customerName"
            placeholder="Acme Corp"
            {...register("customerName")}
            className={errors.customerName ? "border-red-500" : ""}
          />
          {errors.customerName && (
            <p className="text-xs text-red-600">{errors.customerName.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="customerEmail">Customer Email</Label>
          <Input
            id="customerEmail"
            type="email"
            placeholder="billing@acme.com"
            {...register("customerEmail")}
            className={errors.customerEmail ? "border-red-500" : ""}
          />
          {errors.customerEmail && (
            <p className="text-xs text-red-600">{errors.customerEmail.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="amount">Amount (₹)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="5000"
            step="0.01"
            {...register("amount")}
            className={errors.amount ? "border-red-500" : ""}
          />
          {errors.amount && (
            <p className="text-xs text-red-600">{errors.amount.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dueDate">Due Date</Label>
          <Input
            id="dueDate"
            type="date"
            {...register("dueDate")}
            className={errors.dueDate ? "border-red-500" : ""}
          />
          {errors.dueDate && (
            <p className="text-xs text-red-600">{errors.dueDate.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="notes">
          Notes{" "}
          <span className="text-zinc-400 font-normal text-xs">(optional)</span>
        </Label>
        <Textarea
          id="notes"
          placeholder="Project description, PO number, etc."
          rows={3}
          {...register("notes")}
          className={errors.notes ? "border-red-500" : ""}
        />
        {errors.notes && (
          <p className="text-xs text-red-600">{errors.notes.message}</p>
        )}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditing ? "Saving..." : "Creating..."}
            </>
          ) : isEditing ? "Save Changes" : "Create Invoice"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}