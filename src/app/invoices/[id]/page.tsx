"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { InvoiceDetail } from "@/components/invoices/invoice-detail";

export default function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/invoices/${id}`)
      .then(res => res.json())
      .then(data => { setInvoice(data); setLoading(false); });
  }, [id]);

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;
  if (!invoice) return <div className="p-8 text-red-500">Invoice not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <InvoiceDetail invoice={invoice} />
    </div>
  );
}
