"use client";

import { useEffect, useState } from "react";

export default function CustomerPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/customers?page=1&pageSize=50")
      .then((r) => r.json())
      .then((d) => { setCustomers(d.data || []); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat pelanggan...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Manajemen Pelanggan</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr><th className="p-3 border">Nama</th><th className="p-3 border">WhatsApp</th><th className="p-3 border">Email</th><th className="p-3 border">Total Servis</th></tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="p-3 border">{c.name}</td>
                <td className="p-3 border">{c.whatsapp}</td>
                <td className="p-3 border">{c.email || "-"}</td>
                <td className="p-3 border">{c.bookings?.length || 0}</td>
              </tr>
            ))}
            {customers.length === 0 && <tr><td className="p-3 border text-gray-500" colSpan={4}>Tidak ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
