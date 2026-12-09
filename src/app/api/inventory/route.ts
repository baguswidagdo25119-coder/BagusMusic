import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";

const inventorySchema = z.object({
  name: z.string().min(2),
  category: z.string().min(1),
  supplierId: z.string().optional(),
  buyPrice: z.coerce.number().nonnegative(),
  sellPrice: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative().optional(),
  minStock: z.coerce.number().int().nonnegative().optional(),
  unit: z.string().optional(),
  isActive: z.boolean().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const low = searchParams.get("lowStock") === "true";
  const where = low ? { stock: { lt: 1 } } : {};
  const items = await db.inventory.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * pageSize, take: pageSize, include: { supplier: true } });
  const total = await db.inventory.count({ where });
  return listResponse(items, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = inventorySchema.parse(await req.json());
  const item = await db.inventory.create({ data: body, include: { supplier: true } });
  return okResponse(item, "Item stok dibuat");
}

async function getOne(id: string) {
  const item = await db.inventory.findUnique({ where: { id }, include: { supplier: true, transactions: true } });
  if (!item) return errResponse("Item tidak ditemukan", 404);
  return okResponse(item);
}

async function updateOne(id: string, req: NextRequest) {
  const body = inventorySchema.partial().parse(await req.json());
  const item = await db.inventory.update({ where: { id }, data: body });
  return okResponse(item, "Item diperbarui");
}

async function removeOne(id: string) {
  await db.inventory.update({ where: { id }, data: { isActive: false } });
  return okResponse(null, "Item dinonaktifkan");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
