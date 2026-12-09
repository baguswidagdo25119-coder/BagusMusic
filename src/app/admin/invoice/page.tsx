"use client";

import { useEffect, useState } from "react";

const stat = (label: string, value: string, color: string) => (
  <div className={`bg-white p-5 rounded-xl shadow border ${color}`}>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default function InvoicePage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/invoices?page=1&pageSize=50")
      .then((r) => r.json())
      .then((d) => { setInvoices(d.data || []); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat invoice...</div>;

  const total = invoices.reduce((sum, inv) => sum + Number(inv.total || 0), 0);
  const paid = invoices.reduce((sum, inv) => sum + Number(inv.paid || 0), 0);
  const due = invoices.reduce((sum, inv) => sum + Number(inv.due || 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manajemen Invoice</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stat("Total Invoice", total.toLocaleString("id-ID"), "border-blue-200 bg-blue-50")}
        {stat("Terbayar", paid.toLocaleString("id-ID"), "border-green-200 bg-green-50")}
        {stat("Jatuh Tempo", due.toLocaleString("id-ID"), "border-yellow-200 bg-yellow-50")}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">No. Invoice</th>
              <th className="p-3 border">Transaksi</th>
              <th className="p-3 border">Pelanggan</th>
              <th className="p-3 border">Total</th>
              <th className="p-3 border">Terbayar</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b">
                <td className="p-3 border font-mono">{inv.invoiceNo}</td>
                <td className="p-3 border">{inv.sale?.saleNo || inv.serviceOrder?.serviceOrderNo || "-"}</td>
                <td className="p-3 border">{inv.sale?.customer?.name || "-"}</td>
                <td className="p-3 border font-mono">Rp {Number(inv.total || 0).toLocaleString("id-ID")}</td>
                <td className="p-3 border font-mono">Rp {Number(inv.paid || 0).toLocaleString("id-ID")}</td>
                <td className="p-3 border capitalize">{inv.status}</td>
              </tr>
            ))}
            {invoices.length === 0 && <tr><td className="p-3 border text-gray-500 text-center" colSpan={6}>Tidak ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
