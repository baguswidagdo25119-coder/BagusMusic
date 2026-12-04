import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

const customerSchema = z.object({
  name: z.string().min(2),
  whatsapp: z.string().min(5),
  email: z.string().email().optional(),
  address: z.string().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const search = searchParams.get("search") || "";
  const customers = await db.customer.findMany({
    where: { OR: [{ name: { contains: search } }, { whatsapp: { contains: search } }] },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { user: true },
  });
  const total = await db.customer.count({
    where: { OR: [{ name: { contains: search } }, { whatsapp: { contains: search } }] },
  });
  return listResponse(customers, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = customerSchema.parse(await req.json());
  const customer = await db.customer.create({
    data: { ...body, user: { create: { email: body.whatsapp, password: await hashPassword(body.whatsapp), name: body.name, role: "CUSTOMER" } } },
    include: { user: true },
  });
  return okResponse(customer, "Customer dibuat");
}

async function getOne(id: string) {
  const c = await db.customer.findUnique({ where: { id }, include: { user: true, bookings: true, sales: true } });
  if (!c) return errResponse("Customer tidak ditemukan", 404);
  return okResponse(c);
}

async function updateOne(id: string, req: NextRequest) {
  const body = customerSchema.parse(await req.json());
  const c = await db.customer.update({ where: { id }, data: body });
  return okResponse(c, "Customer diperbarui");
}

async function removeOne(id: string) {
  await db.customer.delete({ where: { id } });
  return okResponse(null, "Customer dihapus");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
