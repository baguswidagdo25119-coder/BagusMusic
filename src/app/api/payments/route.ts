import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";

const paymentSchema = z.object({
  saleId: z.string().min(1),
  serviceOrderId: z.string().optional(),
  method: z.enum(["CASH", "TRANSFER", "QRIS", "E_WALLET", "PAYMENT_GATEWAY"]),
  amount: z.coerce.number().positive(),
  reference: z.string().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const payments = await db.payment.findMany({
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { sale: true, serviceOrder: true },
  });
  const total = await db.payment.count();
  return listResponse(payments, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = paymentSchema.parse(await req.json());
  const payment = await db.payment.create({ data: body, include: { sale: true } });
  await db.sale.update({ where: { id: body.saleId }, data: { amountPaid: { increment: body.amount } } });
  return okResponse(payment, "Pembayaran dicatat");
}

async function getOne(id: string) {
  const p = await db.payment.findUnique({ where: { id }, include: { sale: true, serviceOrder: true } });
  if (!p) return errResponse("Pembayaran tidak ditemukan", 404);
  return okResponse(p);
}

async function updateOne(id: string, req: NextRequest) {
  const body = paymentSchema.partial().parse(await req.json());
  const p = await db.payment.update({ where: { id }, data: body });
  return okResponse(p, "Pembayaran diperbarui");
}

async function removeOne(id: string) {
  await db.payment.delete({ where: { id } });
  return okResponse(null, "Pembayaran dihapus");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
