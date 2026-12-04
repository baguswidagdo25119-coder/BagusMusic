"use client";

import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow border border-red-100">
        <div className="text-center mb-6">
          <span className="text-red-500 font-bold text-2xl">⚠</span>
          <h2 className="text-2xl font-bold text-gray-900">Akses Ditolak</h2>
          <p className="text-sm text-gray-500">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
        </div>
        <div className="space-y-3">
          <Link href="/login" className="w-full bg-yellow-500 text-gray-900 font-semibold py-3 rounded text-center hover:bg-yellow-400 block">Masuk kembali</Link>
          <Link href="/" className="w-full border border-gray-300 text-gray-700 font-semibold py-3 rounded text-center hover:bg-gray-50 block">Kembali ke beranda</Link>
        </div>
      </div>
    </div>
  );
}
