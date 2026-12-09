import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";

const serviceSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(1),
  description: z.string().optional(),
  basePrice: z.coerce.number().positive(),
  duration: z.coerce.number().positive().optional(),
  isActive: z.boolean().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const services = await db.service.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
  });
  const total = await db.service.count({ where: { isActive: true } });
  return listResponse(services, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = serviceSchema.parse(await req.json());
  const s = await db.service.create({ data: { ...body, duration: body.duration ?? 30 } });
  return okResponse(s, "Layanan dibuat");
}

async function getOne(id: string) {
  const s = await db.service.findUnique({ where: { id } });
  if (!s) return errResponse("Layanan tidak ditemukan", 404);
  return okResponse(s);
}

async function updateOne(id: string, req: NextRequest) {
  const body = serviceSchema.parse(await req.json());
  const s = await db.service.update({ where: { id }, data: body });
  return okResponse(s, "Layanan diperbarui");
}

async function removeOne(id: string) {
  await db.service.update({ where: { id }, data: { isActive: false } });
  return okResponse(null, "Layanan dinonaktifkan");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
