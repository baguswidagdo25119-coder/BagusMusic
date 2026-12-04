import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";

const saleSchema = z.object({
  customerId: z.string().optional(),
  bookingId: z.string().optional(),
  serviceOrderId: z.string().optional(),
  subtotal: z.coerce.number().nonnegative(),
  discount: z.coerce.number().nonnegative().optional(),
  dp: z.coerce.number().nonnegative().optional(),
  total: z.coerce.number().nonnegative(),
  status: z.string().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const sales = await db.sale.findMany({
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { customer: true, saleItems: true, payments: true, invoice: true },
  });
  const total = await db.sale.count();
  return listResponse(sales, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = saleSchema.parse(await req.json());
  const count = await db.sale.count();
  const saleNo = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(5, "0")}`;
  const sale = await db.sale.create({ data: { ...body, saleNo, amountPaid: 0 }, include: { customer: true } });
  return okResponse(sale, "Transaksi dibuat");
}

async function getOne(id: string) {
  const s = await db.sale.findUnique({ where: { id }, include: { customer: true, saleItems: true, payments: true, invoice: true } });
  if (!s) return errResponse("Transaksi tidak ditemukan", 404);
  return okResponse(s);
}

async function updateOne(id: string, req: NextRequest) {
  const body = saleSchema.partial().parse(await req.json());
  const s = await db.sale.update({ where: { id }, data: body });
  return okResponse(s, "Transaksi diperbarui");
}

async function removeOne(id: string) {
  await db.sale.delete({ where: { id } });
  return okResponse(null, "Transaksi dihapus");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
