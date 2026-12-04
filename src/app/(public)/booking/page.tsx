"use client";

import { useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<any>({
    name: "", whatsapp: "", email: "", instrument: "", brand: "", model: "", serialNo: "",
    complaint: "", serviceType: "Servis Umum", photo: "", bookingDate: "", bookingTime: "", notes: "",
  });
  const [submitted, setSubmitted] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const next = () => setStep((s) => (s < 3 ? s + 1 : s));
  const back = () => setStep((s) => (s > 1 ? s - 1 : s));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);
    try {
      const bookingDateTime = form.bookingDate && form.bookingTime
        ? `${form.bookingDate}T${form.bookingTime}:00`
        : new Date().toISOString();
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          customerWhatsapp: form.whatsapp,
          instrument: form.instrument,
          brand: form.brand,
          model: form.model,
          serialNo: form.serialNo || undefined,
          complaint: form.complaint,
          serviceType: form.serviceType,
          photoUrl: form.photo || undefined,
          bookingDate: bookingDateTime,
          bookingTime: form.bookingTime,
          notes: form.notes || undefined,
        }),
      });
      const d = await res.json();
      if (!res.ok || !d.success) {
        setSubmitError(d.error ?? "Gagal membuat booking");
        setSubmitting(false);
        return;
      }
      setSubmitted(d.data);
    } catch {
      setSubmitError("Terjadi kesalahan saat mengirim booking");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto p-4 text-center">
        <div className="bg-green-100 border border-green-200 p-6 rounded-xl inline-block">
          <span className="text-green-600 font-bold text-xl">✓</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Booking Berhasil</h1>
          <p className="mt-2 text-gray-600">Nomor booking: <span className="font-mono font-bold">{submitted.bookingNo}</span></p>
          <p className="mt-2 text-sm text-gray-500">Simpan nomor booking untuk cek status servis.</p>
        </div>
        <div className="mt-6 space-y-2">
          <Link href="/" className="bg-yellow-500 text-gray-900 font-semibold px-6 py-2.5 rounded hover:bg-yellow-400 inline-block">← Kembali ke beranda</Link>
          <Link href="/cek-status" className="text-yellow-600 text-sm hover:underline">Cek status servis</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Booking Servis</h1>
      <div className="border rounded-xl p-6 bg-white shadow-sm">
        {step === 1 && (
          <>
            <p className="text-sm text-gray-500 mb-6">Langkah 1/3 — Data Anda</p>
            <input className="w-full border p-3 rounded mb-3" placeholder="Nama lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="w-full border p-3 rounded mb-3" type="tel" placeholder="WhatsApp" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
            <input className="w-full border p-3 rounded mb-5" type="email" placeholder="Email (opsional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <button onClick={next} disabled={!form.name || !form.whatsapp} className={`w-full py-3 rounded font-semibold ${!form.name || !form.whatsapp ? "bg-gray-300 text-gray-500" : "bg-yellow-500 text-gray-900 hover:bg-yellow-400"}`}>Lanjut</button>
          </>
        )}
        {step === 2 && (
          <>
            <p className="text-sm text-gray-500 mb-6">Langkah 2/3 — Data Alat</p>
            <input className="w-full border p-3 rounded mb-3" placeholder="Jenis alat (gitar, drum, dll)" value={form.instrument} onChange={(e) => setForm({ ...form, instrument: e.target.value })} />
            <input className="w-full border p-3 rounded mb-3" placeholder="Merek" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            <input className="w-full border p-3 rounded mb-3" placeholder="Model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
            <input className="w-full border p-3 rounded mb-3" placeholder="Nomor seri (opsional)" value={form.serialNo} onChange={(e) => setForm({ ...form, serialNo: e.target.value })} />
            <textarea className="w-full border p-3 rounded mb-3" rows={3} placeholder="Keluhan/kerusakan" value={form.complaint} onChange={(e) => setForm({ ...form, complaint: e.target.value })} />
            <input className="w-full border p-3 rounded mb-5" type="file" accept="image/*" capture="environment" />
            <div className="flex gap-2 mb-5">
              <button onClick={back} className="flex-1 border p-3 rounded">Kembali</button>
              <button onClick={next} disabled={!form.instrument || !form.brand || !form.model || !form.complaint} className={`flex-1 py-3 rounded font-semibold ${!form.instrument || !form.brand || !form.model || !form.complaint ? "bg-gray-300 text-gray-500" : "bg-yellow-500 text-gray-900 hover:bg-yellow-400"}`}>Lanjut</button>
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <p className="text-sm text-gray-500 mb-6">Langkah 3/3 — Jadwal &amp; Kirim</p>
            <input className="w-full border p-3 rounded mb-3" type="date" value={form.bookingDate} onChange={(e) => setForm({ ...form, bookingDate: e.target.value })} />
            <input className="w-full border p-3 rounded mb-5" type="time" value={form.bookingTime} onChange={(e) => setForm({ ...form, bookingTime: e.target.value })} />
            <textarea className="w-full border p-3 rounded mb-5" rows={2} placeholder="Catatan" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            {submitError && <p className="mb-3 text-red-500 text-sm">{submitError}</p>}
            <button onClick={handleSubmit} disabled={submitting || !form.bookingDate || !form.bookingTime} className={`w-full py-3 rounded font-semibold ${submitting || !form.bookingDate || !form.bookingTime ? "bg-gray-300 text-gray-500" : "bg-yellow-500 text-gray-900 hover:bg-yellow-400"}`}>
              {submitting ? "Mengirim..." : "Kirim Booking"}
            </button>
          </>
        )}
      </div>
      <p className="mt-4 text-sm text-center text-gray-500">
        Setelah booking, Anda akan menerima nomor booking untuk cek status.
      </p>
      <Link href="/" className="block text-center text-sm text-yellow-600 mt-2">← Kembali ke beranda</Link>
    </div>
  );
}
