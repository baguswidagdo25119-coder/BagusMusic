"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email, password }),
      });
      const d = await res.json();
      if (!res.ok || !d.success) {
        setError(d.error ?? "Login gagal");
        setLoading(false);
        return;
      }
      const role = d.data?.user?.role;
      if (role === "ADMIN" || role === "OWNER") {
        router.push("/admin/dashboard");
      } else if (role === "TEKNISI") {
        router.push("/teknisi");
      } else {
        router.push("/");
      }
    } catch {
      setError("Terjadi kesalahan saat login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow border">
        <div className="text-center mb-6">
          <span className="text-yellow-500 font-bold text-xl">♪</span>
          <h2 className="text-2xl font-bold text-gray-900">Masuk Admin</h2>
          <p className="text-sm text-gray-500">BagusMusik — Servis Alat Musik</p>
        </div>
        {error && (
          <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-yellow-500 outline-none"
              type="email"
              placeholder="admin@bagusmusik.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-yellow-500 outline-none"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            disabled={loading}
            className="w-full bg-yellow-500 text-gray-900 font-semibold py-3 rounded hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Masuk..." : "Masuk"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Demo: admin@bagusmusik.id / admin123
        </p>
        <p className="text-center text-sm text-gray-500 mt-2">
          Kembali ke{" "}
          <Link href="/" className="text-yellow-600 hover:underline font-medium">
            beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
