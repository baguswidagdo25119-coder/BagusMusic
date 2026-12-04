"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const statusBadge = (s: string) => {
  const colors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-700",
    RECEIVED: "bg-blue-100 text-blue-700",
    DIAGNOSING: "bg-indigo-100 text-indigo-700",
    WAITING_APPROVAL: "bg-yellow-100 text-yellow-700",
    IN_PROGRESS: "bg-purple-100 text-purple-700",
    COMPLETED: "bg-green-100 text-green-700",
    READY_FOR_PICKUP: "bg-orange-100 text-orange-700",
    PAID: "bg-emerald-100 text-emerald-700",
    CLOSED: "bg-teal-100 text-teal-700",
    CANCELLED: "bg-red-100 text-red-700",
  };
  return <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[s] || "bg-gray-100"}`}>{s}</span>;
};

export default function TeknisiPage() {
  const [sos, setSos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/service-orders?page=1&pageSize=50")
      .then((r) => {
        if (!r.ok) throw new Error("Tidak dapat memuat work order");
        return r.json();
      })
      .then((d) => { setSos(d.data || []); setLoading(false); })
      .catch(() => { setError("Gagal memuat data. Silakan login sebagai teknisi."); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat pekerjaan...</div>;
  if (error) return (
    <div className="max-w-md mx-auto p-4 text-center">
      <h2 className="text-xl font-bold text-gray-900">Akses Ditolak</h2>
      <p className="text-red-600">{error}</p>
      <Link href="/login" className="mt-4 inline-block bg-yellow-500 text-gray-900 font-semibold px-6 py-2 rounded hover:bg-yellow-400">Masuk sebagai Teknisi</Link>
    </div>
  );

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Pekerjaan Saya</h1>
        <Link href="/api/service-orders" className="text-xs text-yellow-600 hover:underline hidden sm:block">Refresh</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">No. SO</th>
              <th className="p-3 border">Booking</th>
              <th className="p-3 border">Alat</th>
              <th className="p-3 border">Pelanggan</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sos.map((s) => (
              <tr key={s.id} className="border-b hover:bg-gray-50">
                <td className="p-3 border font-mono">{s.serviceOrderNo}</td>
                <td className="p-3 border">{s.booking?.bookingNo || "-"}</td>
                <td className="p-3 border">{s.instrument} {s.brand}</td>
                <td className="p-3 border">{s.booking?.customer?.name || "-"}</td>
                <td className="p-3 border">{statusBadge(s.status)}</td>
                <td className="p-3 border">
                  <Link href={`/service-order/${s.id}`} className="text-yellow-600 text-xs hover:underline">Buka</Link>
                </td>
              </tr>
            ))}
            {sos.length === 0 && (
              <tr><td className="p-3 border text-gray-500 text-center" colSpan={6}>Belum ada work order.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-500">
        Teknisi dapat melihat dan memperbarui work order yang ditugaskan. Laporan keuangan dan pengaturan tidak dapat diakses.
      </p>
    </div>
  );
}
