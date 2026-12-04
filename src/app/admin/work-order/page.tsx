"use client";

import { useEffect, useState } from "react";

export default function WorkOrderPage() {
  const [sos, setSos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/service-orders?page=1&pageSize=50")
      .then((r) => r.json())
      .then((d) => { setSos(d.data || []); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat work order...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Work Order / Service Order</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr><th className="p-3 border">No. SO</th><th className="p-3 border">Booking</th><th className="p-3 border">Teknisi</th><th className="p-3 border">Status</th><th className="p-3 border">Biaya Jasa</th></tr>
          </thead>
          <tbody>
            {sos.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-3 border font-mono">{s.serviceOrderNo}</td>
                <td className="p-3 border">{s.booking?.bookingNo}</td>
                <td className="p-3 border">{s.technician?.name || "-"}</td>
                <td className="p-3 border capitalize">{s.status}</td>
                <td className="p-3 border font-mono">Rp {Number(s.serviceCost || 0).toLocaleString("id-ID")}</td>
              </tr>
            ))}
            {sos.length === 0 && <tr><td className="p-3 border text-gray-500" colSpan={5}>Tidak ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
