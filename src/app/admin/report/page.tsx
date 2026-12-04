"use client";

import { useEffect, useState } from "react";

export default function ReportPage() {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reports?type=sales")
      .then((r) => r.json())
      .then((d) => { setData(d.data || {}); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat laporan...</div>;

  const r = (k: string, v: number) => `Rp ${v.toLocaleString("id-ID")}`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Laporan Keuangan</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow border border-green-200 bg-green-50">
          <p className="text-sm text-green-700">Pendapatan</p>
          <p className="text-2xl font-bold">{r("pendapatan", data.sales?.total || 0)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border border-red-200 bg-red-50">
          <p className="text-sm text-red-700">Pengeluaran</p>
          <p className="text-2xl font-bold">{r("pengeluaran", data.expenses?.total || 0)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border border-blue-200 bg-blue-50">
          <p className="text-sm text-blue-700">Laba</p>
          <p className="text-2xl font-bold">{r("laba", data.profit || 0)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border border-yellow-200 bg-yellow-50">
          <p className="text-sm text-yellow-700">Transaksi</p>
          <p className="text-2xl font-bold">{data.sales?.count || 0}</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow border text-sm text-gray-600">
        <p>Catatan: Laporan MVP sederhana (pendapatan, pengeluaran, laba). Untuk akuntansi penuh (double-entry) perlu validasi oleh akuntan profesional.</p>
      </div>
    </div>
  );
}
