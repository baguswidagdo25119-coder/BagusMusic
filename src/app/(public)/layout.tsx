"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex flex-col h-full">
      <nav className="border-b bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-gray-900">
            <span className="text-yellow-500 font-bold text-lg">♪</span> BagusMusik
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/booking" className={active("/booking")}>Booking Servis</Link>
            <Link href="/cek-status" className={active("/cek-status")}>Cek Status</Link>
            <Link href="/services" className={active("/services")}>Layanan</Link>
          </div>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-gray-900 text-gray-300 py-8 text-sm">
        <div className="max-w-6xl mx-auto px-4 text-center">
          BagusMusik — Servis &amp; Reparasi Alat Musik<br />
          Desa Tambakroto, Kec. Kajen, Kab. Pekalongan &nbsp;|&nbsp;
          <a href="https://wa.me/6285888058820" className="text-yellow-400 hover:underline" target="_blank" rel="noopener">
            Hubungi via WhatsApp
          </a>
        </div>
      </footer>
    </div>
  );

  function active(p: string) {
    return pathname === p ? "text-yellow-600 font-medium" : "text-gray-600 hover:text-gray-900";
  }
}
