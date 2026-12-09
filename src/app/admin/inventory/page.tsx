"use client";

import { useEffect, useState } from "react";

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/inventory?page=1&pageSize=50&lowStock=false")
      .then((r) => r.json())
      .then((d) => { setItems(d.data || []); setLoading(false); });
  }, []);

  if (loading) return <div className="p-4">Memuat stok...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Manajemen Stok Spare Part</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr><th className="p-3 border">Nama</th><th className="p-3 border">Kategori</th><th className="p-3 border">Stok</th><th className="p-3 border">Harga Jual</th><th className="p-3 border">Satuan</th></tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className={`border-b ${i.stock <= (i.minStock || 5) ? "bg-red-50" : ""}`}>
                <td className="p-3 border">{i.name}</td>
                <td className="p-3 border">{i.category}</td>
                <td className="p-3 border font-mono">{i.stock}</td>
                <td className="p-3 border font-mono">Rp {Number(i.sellPrice || 0).toLocaleString("id-ID")}</td>
                <td className="p-3 border">{i.unit}</td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-3 border text-gray-500" colSpan={5}>Tidak ada data.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
