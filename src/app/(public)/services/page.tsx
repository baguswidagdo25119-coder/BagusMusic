"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/services?page=1&pageSize=50")
      .then((r) => r.json())
      .then((d) => { setServices(d.data || []); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat layanan...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Daftar Layanan</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => (
          <div key={s.id} className="border rounded-xl p-4 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold">{s.name}</h3>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">{s.category}</span>
            </div>
            <p className="text-sm text-gray-600 mb-2 flex-1">{s.description || "-"}</p>
            <div className="mt-auto text-right">
              <span className="font-bold">Rp {Number(s.basePrice || 0).toLocaleString("id-ID")}</span>
            </div>
            <Link href={`/booking?service=${s.id}`} className="mt-3 block text-center px-3 py-1.5 bg-yellow-500 text-gray-900 text-sm font-semibold rounded hover:bg-yellow-400">
              Pesan Layanan
            </Link>
          </div>
        ))}
        {services.length === 0 && <p className="text-gray-500">Belum ada layanan.</p>}
      </div>
    </div>
  );
}
