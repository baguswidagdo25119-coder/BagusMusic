export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export function errorResponse(message: string, status = 400, details?: unknown): Response {
  return jsonResponse({ success: false, error: message, details }, status);
}

export function successResponse(data: unknown, message = "OK"): Response {
  return jsonResponse({ success: true, message, data });
}

export function paginate<T>(items: T[], page: number, pageSize: number) {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);
}

export function generateNo(prefix: string): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export function requireAuth(req: Request): { userId: string; role: string } | null {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  return null; // token verified in route handlers via lib/auth
}

export const BOOKING_STATUSES = [
  "MENUNGGU", "DIKONFIRMASI", "MENUNGGU_PEMBAYARAN", "DP_DIBAYAR",
  "DIJADWALKAN", "ALAT_DITERIMA", "DIAGNOSIS", "MENUNGGU_PERSETUJUAN",
  "DALAM_PENGERJAAN", "SELESAI", "SIAP_DIAMBIL", "LUNAS", "DIBATALKAN",
];

export const SERVICE_ORDER_STATUSES = [
  "DRAFT", "RECEIVED", "DIAGNOSING", "WAITING_APPROVAL", "IN_PROGRESS",
  "COMPLETED", "READY_FOR_PICKUP", "PAID", "CLOSED", "CANCELLED",
];
