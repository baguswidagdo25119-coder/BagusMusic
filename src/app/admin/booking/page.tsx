"use client";

import { useEffect, useState } from "react";

export default function AdminBookingPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings?page=1&pageSize=50")
      .then((r) => r.json())
      .then((d) => { setBookings(d.data || []); setLoading(false); });
  }, []);

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = {
      MENUNGGU: "bg-gray-100 text-gray-700",
      DIKONFIRMASI: "bg-blue-100 text-blue-700",
      DP_DIBAYAR: "bg-indigo-100 text-indigo-700",
      DALAM_PENGERJAAN: "bg-purple-100 text-purple-700",
      SELESAI: "bg-green-100 text-green-700",
      SIAP_DIAMBIL: "bg-yellow-100 text-yellow-700",
      LUNAS: "bg-emerald-100 text-emerald-700",
      DIBATALKAN: "bg-red-100 text-red-700",
    };
    return <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[s] || "bg-gray-100"}`}>{s}</span>;
  };

  if (loading) return <div className="p-4">Memuat booking...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Manajemen Booking</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr><th className="p-3 border">No. Booking</th><th className="p-3 border">Pelanggan</th><th className="p-3 border">Alat</th><th className="p-3 border">Tanggal</th><th className="p-3 border">Status</th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b hover:bg-gray-50">
                <td className="p-3 border font-mono">{b.bookingNo}</td>
                <td className="p-3 border">{b.customer?.name}</td>
                <td className="p-3 border">{b.instrument} {b.brand}</td>
                <td className="p-3 border">{new Date(b.bookingDate).toLocaleDateString("id-ID")}</td>
                <td className="p-3 border">{statusBadge(b.status)}</td>
              </tr>
            ))}
            {bookings.length === 0 && <tr><td className="p-3 border text-gray-500" colSpan={5}>Tidak ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
