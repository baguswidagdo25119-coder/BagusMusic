import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { hasPermission } from "@/lib/rbac";
import type { Role, Permission } from "@/lib/rbac";
import type { BookingStatus } from "@prisma/client";

const bookingSchema = z.object({
  customerId: z.string().optional(),
  customerName: z.string().optional(),
  customerWhatsapp: z.string().optional(),
  serviceId: z.string().optional(),
  instrument: z.string().min(1),
  brand: z.string().min(1),
  model: z.string().min(1),
  serialNo: z.string().optional(),
  complaint: z.string().min(1),
  serviceType: z.string().min(1),
  photoUrl: z.string().optional(),
  bookingDate: z.string().datetime(),
  bookingTime: z.string().min(1),
  notes: z.string().optional(),
});

function getAuth(req: NextRequest): { role: Role } | null {
  const token = req.cookies.get("bm_token")?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return { role: (payload.role ?? "CUSTOMER") as Role };
}

function requireAuth(auth: { role: Role } | null, permission?: Permission): NextResponse | null {
  if (!auth) {
    if (permission) return errResponse("Unauthorized", 401);
    return null;
  }
  if (permission && !hasPermission(auth.role, permission)) {
    return errResponse("Forbidden", 403);
  }
  return null;
}

async function list(req: NextRequest) {
  const auth = requireAuth(getAuth(req), "BOOKING_VIEW");
  if (auth) return auth;
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const status = (searchParams.get("status") || undefined) as BookingStatus | undefined;
  const search = searchParams.get("search") || undefined;
  const where: any = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { bookingNo: { contains: search, mode: "insensitive" } },
      { customer: { name: { contains: search, mode: "insensitive" } } },
      { customer: { whatsapp: { contains: search, mode: "insensitive" } } },
    ];
  }
  const bookings = await db.booking.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { customer: true, service: true, serviceOrder: true },
  });
  const total = await db.booking.count({ where });
  return listResponse(bookings, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = bookingSchema.parse(await req.json());
  let customerId = body.customerId;
  if (!customerId) {
    const customer = await db.customer.create({
      data: {
        name: body.customerName ?? "Pelanggan",
        whatsapp: body.customerWhatsapp ?? "",
        email: undefined,
        user: {
          create: {
            email: `guest-${Date.now()}@bagusmusik.id`,
            password: "guest",
            name: body.customerName ?? "Pelanggan",
            role: "CUSTOMER",
            phone: body.customerWhatsapp ?? "",
          },
        },
      },
    });
    customerId = customer.id;
  }
  const count = await db.booking.count();
  const bookingNo = `BOOK-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;
  const booking = await db.booking.create({
    data: { ...body, customerId, bookingNo, status: "MENUNGGU", amountPaid: 0 },
    include: { customer: true, service: true, serviceOrder: true },
  });
  return okResponse(booking, "Booking dibuat");
}

async function getOne(id: string) {
  const b = await db.booking.findUnique({ where: { id }, include: { customer: true, service: true, serviceOrder: true } });
  if (!b) return errResponse("Booking tidak ditemukan", 404);
  return okResponse(b);
}

async function updateOne(id: string, req: NextRequest) {
  const auth = requireAuth(getAuth(req), "BOOKING_UPDATE");
  if (auth) return auth;
  const body = bookingSchema.partial().parse(await req.json());
  const b = await db.booking.update({ where: { id }, data: body });
  return okResponse(b, "Booking diperbarui");
}

async function removeOne(id: string) {
  await db.booking.update({ where: { id }, data: { status: "DIBATALKAN" } });
  return okResponse(null, "Booking dibatalkan");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
