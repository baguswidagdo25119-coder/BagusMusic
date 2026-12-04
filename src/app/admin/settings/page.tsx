"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const defaults = {
    business_contact_wa: "+6285888058820",
    business_contact_address: "Desa Tambakroto, Kec. Kajen, Kab. Pekalongan",
    business_contact_email: "baguswidagdo117@gmail.com",
  };

  async function save() {
    setSaving(true);
    try {
      await fetch("/api/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(defaults) });
      setMsg("Pengaturan tersimpan.");
    } catch { setMsg("Gagal menyimpan."); }
    setSaving(false);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Pengaturan Bisnis</h1>
      <div className="bg-white p-6 rounded-xl shadow border space-y-4">
        <p className="text-sm text-gray-600">Nilai ini digunakan untuk Kartu Kontak Bisnis di beranda admin dan tombol WhatsApp.</p>
        {Object.entries(defaults).map(([key, val]) => (
          <div key={key} className="flex items-center gap-4">
            <span className="w-48 text-sm text-gray-600 font-mono">{key}</span>
            <input className="flex-1 border p-2 rounded" value={val} readOnly />
          </div>
        ))}
        <button onClick={save} disabled={saving} className="bg-yellow-500 text-gray-900 font-semibold py-2 px-6 rounded hover:bg-yellow-400 disabled:opacity-50">
          {saving ? "Menyimpan..." : "Simpan Nilai Awal (Seed)"}
        </button>
        {msg && <p className="text-sm">{msg}</p>}
      </div>
    </div>
  );
}
