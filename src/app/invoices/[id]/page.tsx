"use client";

import { useEffect, useState } from "react";
import { InvoiceDetail } from "@/components/invoices/invoice-detail";

export default function InvoiceDetailPage({ params }: { params: { id: string } }) {
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/invoices/${params.id}`)
      .then(res => res.json())
      .then(data => { setInvoice(data); setLoading(false); });
  }, [params.id]);

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;
  if (!invoice) return <div className="p-8 text-red-500">Invoice not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <InvoiceDetail invoice={invoice} />
    </div>
  );
}
