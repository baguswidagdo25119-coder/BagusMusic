import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";
import { hasPermission } from "@/lib/rbac";
import type { Role, Permission } from "@/lib/rbac";

const ADMIN_ROLES: Role[] = ["ADMIN", "OWNER"];
const TEKNISI_ROLES: Role[] = ["TEKNISI", "ADMIN", "OWNER"];

const ROUTE_PERMISSIONS: Record<string, Permission> = {
  "/admin/booking": "BOOKING_VIEW",
  "/admin/work-order": "WORKORDER_VIEW",
  "/admin/inventory": "INVENTORY_VIEW",
  "/admin/pos": "POS_VIEW",
  "/admin/invoice": "POS_VIEW",
  "/admin/report": "REPORT_VIEW",
  "/admin/settings": "SETTING_MANAGE",
  "/teknisi": "WORKORDER_VIEW",
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname.startsWith("/admin");
  const isTeknisi = pathname.startsWith("/teknisi");
  const isAdminApi = pathname.startsWith("/api/admin");
  if (!isAdmin && !isTeknisi && !isAdminApi) return NextResponse.next();

  const token = request.cookies.get("bm_token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const role = payload.role as Role;
  const allowedRoles = isTeknisi ? TEKNISI_ROLES : ADMIN_ROLES;
  if (!allowedRoles.includes(role)) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  const permission = ROUTE_PERMISSIONS[pathname];
  if (permission && !hasPermission(role, permission)) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/teknisi/:path*", "/api/admin/:path*"],
};
