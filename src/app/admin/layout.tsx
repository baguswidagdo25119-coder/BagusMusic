"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/admin/booking", label: "Booking", icon: "📋" },
  { href: "/admin/work-order", label: "Work Order", icon: "🔧" },
  { href: "/admin/customer", label: "Pelanggan", icon: "👥" },
  { href: "/admin/inventory", label: "Stok", icon: "📦" },
  { href: "/admin/pos", label: "POS", icon: "💰" },
  { href: "/admin/invoice", label: "Invoice", icon: "🧾" },
  { href: "/admin/report", label: "Laporan", icon: "📊" },
  { href: "/admin/settings", label: "Pengaturan", icon: "⚙️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col">
        <div className="p-5 flex items-center gap-2 font-bold text-xl">
          <span className="text-yellow-500">♪</span> BagusMusik
        </div>
        <nav className="flex-1 px-3 py-2 space-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg ${pathname === l.href ? "bg-yellow-500 text-gray-900" : "text-gray-300 hover:bg-gray-800"}`}>
              <span>{l.icon}</span> {l.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t text-xs text-gray-400">Admin Panel</div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0">
          <h2 className="font-semibold text-gray-900">{links.find((l) => l.href === pathname)?.label || "Admin"}</h2>
          <div className="flex items-center gap-3"><span className="text-sm text-gray-600">Admin</span></div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
