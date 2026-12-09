import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { hasPermission } from "@/lib/rbac";
import type { Role, Permission } from "@/lib/rbac";

const soSchema = z.object({
  bookingId: z.string().min(1),
  technicianId: z.string().optional(),
  instrument: z.string().min(1),
  brand: z.string().min(1),
  model: z.string().min(1),
  serialNo: z.string().optional(),
  initialCondition: z.string().optional(),
  complaint: z.string().min(1),
  diagnosis: z.string().optional(),
  status: z.enum(["DRAFT", "RECEIVED", "DIAGNOSING", "WAITING_APPROVAL", "IN_PROGRESS", "COMPLETED", "READY_FOR_PICKUP", "PAID", "CLOSED", "CANCELLED"]).optional(),
  serviceCost: z.coerce.number().nonnegative().optional(),
  estimatedCost: z.coerce.number().nonnegative().optional(),
  estimatedFinish: z.string().datetime().optional(),
  technicianNotes: z.string().optional(),
  beforePhotoUrl: z.string().optional(),
  afterPhotoUrl: z.string().optional(),
});

function getAuth(req: NextRequest): { role: Role } | null {
  const token = req.cookies.get("bm_token")?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return { role: (payload.role ?? "CUSTOMER") as Role };
}

function requireAuth(auth: { role: Role } | null, permission?: Permission): NextResponse | null {
  if (!auth) return errResponse("Unauthorized", 401);
  if (permission && !hasPermission(auth.role, permission)) {
    return errResponse("Forbidden", 403);
  }
  return null;
}

async function list(req: NextRequest) {
  const auth = requireAuth(getAuth(req), "WORKORDER_VIEW");
  if (auth) return auth;
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const sos = await db.serviceOrder.findMany({
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { booking: true, technician: true, serviceItems: true, invoice: true },
  });
  const total = await db.serviceOrder.count();
  return listResponse(sos, total, page, pageSize);
}

async function create(req: NextRequest) {
  const auth = requireAuth(getAuth(req), "WORKORDER_CREATE");
  if (auth) return auth;
  const body = soSchema.parse(await req.json());
  const count = await db.serviceOrder.count();
  const no = `SO-${new Date().getFullYear()}-${String(count + 1).padStart(5, "0")}`;
  const so = await db.serviceOrder.create({ data: { ...body, serviceOrderNo: no }, include: { booking: true } });
  return okResponse(so, "Work Order dibuat");
}

async function getOne(id: string) {
  const so = await db.serviceOrder.findUnique({ where: { id }, include: { booking: true, technician: true, serviceItems: true, invoice: true } });
  if (!so) return errResponse("Work Order tidak ditemukan", 404);
  return okResponse(so);
}

async function updateOne(id: string, req: NextRequest) {
  const auth = requireAuth(getAuth(req), "WORKORDER_UPDATE");
  if (auth) return auth;
  const body = soSchema.partial().parse(await req.json());
  const so = await db.serviceOrder.update({ where: { id }, data: body });
  return okResponse(so, "Work Order diperbarui");
}

async function removeOne(id: string, req: NextRequest) {
  const auth = requireAuth(getAuth(req), "WORKORDER_UPDATE");
  if (auth) return auth;
  await db.serviceOrder.update({ where: { id }, data: { status: "CANCELLED" } });
  return okResponse(null, "Work Order dibatalkan");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
