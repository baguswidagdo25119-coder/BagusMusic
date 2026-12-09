"use client";

import { useState } from "react";

export default function CekStatusPage() {
  const [no, setNo] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function cek() {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?search=${encodeURIComponent(no)}&page=1&pageSize=1`);
      const d = await res.json();
      setResult((d.data || [])[0] || null);
    } catch { setResult(null); }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Cek Status Servis</h1>
      <div className="border rounded-xl p-6 bg-white shadow-sm">
        <p className="text-sm text-gray-500 mb-4">Masukkan nomor booking (contoh: BOOK-2026-0001)</p>
        <div className="flex gap-2 mb-4">
          <input className="flex-1 border p-3 rounded" value={no} onChange={(e) => setNo(e.target.value)} placeholder="Nomor booking" />
          <button onClick={cek} disabled={loading} className="bg-yellow-500 text-gray-900 font-semibold px-4 py-3 rounded hover:bg-yellow-400 disabled:opacity-50">
            {loading ? "Mencari..." : "Cek Status"}
          </button>
        </div>
        {result && (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Nomor</span>
              <span className="font-mono font-bold">{result.bookingNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pelanggan</span>
              <span>{result.customer?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Alat</span>
              <span>{result.instrument} {result.brand} {result.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status</span>
              <span className="font-semibold capitalize">{result.status}</span>
            </div>
            {result.serviceOrder && (
              <div className="pt-3 border-t">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">Work Order</p>
                <span className="font-mono">{result.serviceOrder.serviceOrderNo}</span>
              </div>
            )}
          </div>
        )}
        {!loading && result === null && no && <p className="text-red-500 text-sm">Data tidak ditemukan.</p>}
      </div>
    </div>
  );
}
