"use client";

import { useState } from "react";

export default function POSPage() {
  const [total, setTotal] = useState(0);
  const [dp, setDp] = useState(0);

  const items = [
    { name: "Jasa Servis Gitar", price: 150000 },
    { name: "Senar Gitar", price: 50000 },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Point of Sale</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="font-semibold mb-4">Item Transaksi</h3>
          <ul className="space-y-2">
            {items.map((it) => (
              <li key={it.name} className="flex justify-between p-2 border rounded">
                <span>{it.name}</span>
                <span>Rp {it.price.toLocaleString("id-ID")}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border flex flex-col">
          <h3 className="font-semibold mb-4">Ringkasan</h3>
          <div className="flex justify-between text-lg font-bold mb-2"><span>Total</span><span>Rp {total.toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between"><span>DP</span><span>Rp {dp.toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between text-green-600 font-bold mt-2"><span>Sisa</span><span>Rp {(total - dp).toLocaleString("id-ID")}</span></div>
          <div className="mt-4 space-y-2">
            <input type="number" className="w-full border p-2 rounded" placeholder="Nominal DP" onChange={(e) => setDp(Number(e.target.value || 0))} />
            <button className="w-full bg-yellow-500 text-gray-900 font-bold py-3 rounded hover:bg-yellow-400">Bayar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
