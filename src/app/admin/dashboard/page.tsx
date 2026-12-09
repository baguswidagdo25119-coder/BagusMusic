"use client";

import { useEffect, useState } from "react";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const stat = (label: string, value: string, color: string) => (
  <div className={`bg-white p-5 rounded-xl shadow border ${color}`}>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default function DashboardPage() {
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reports?type=sales")
      .then((r) => r.json())
      .then((d) => { setStats(d.data || {}); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow border border-yellow-200 bg-yellow-50">
        <h3 className="font-semibold text-gray-900 mb-2">Kontak Bisnis</h3>
        <p className="text-sm text-gray-600 mb-3">
          Desa Tambakroto, Kec. Kajen, Kab. Pekalongan &nbsp;|&nbsp;
          baguswidagdo117@gmail.com
        </p>
        <WhatsAppButton className="w-auto" />
      </div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stat("Pendapatan Bulan Ini", `Rp ${(stats.sales?.total || 0).toLocaleString("id-ID")}`, "border-yellow-200 bg-yellow-50")}
        {stat("Transaksi", String(stats.sales?.count || 0), "border-blue-200 bg-blue-50")}
        {stat("Booking", String(stats.bookings || 0), "border-indigo-200 bg-indigo-50")}
        {stat("Stok Menipis", String(stats.lowStock || 0), "border-red-200 bg-red-50")}
      </div>
      <div className="bg-white p-6 rounded-xl shadow border">
        <h3 className="font-semibold mb-4">Ringkasan Keuangan</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Pendapatan</span><span className="font-semibold">Rp {(stats.sales?.total || 0).toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between"><span>Pengeluaran</span><span className="font-semibold">Rp {(stats.expenses?.total || 0).toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between text-green-600 font-bold"><span>Laba</span><span>Rp {(stats.profit || 0).toLocaleString("id-ID")}</span></div>
        </div>
      </div>
    </div>
  );
}
