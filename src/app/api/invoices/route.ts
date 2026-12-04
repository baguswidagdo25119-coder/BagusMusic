import { NextRequest, NextResponse } from "next/server";
import { crudRoute, okResponse, errResponse, listResponse } from "@/lib/api";
import { z } from "zod";
import { db } from "@/lib/db";

const invoiceSchema = z.object({
  saleId: z.string().min(1),
  serviceOrderId: z.string().optional(),
  total: z.coerce.number().nonnegative(),
  paid: z.coerce.number().nonnegative().optional(),
  due: z.coerce.number().nonnegative(),
  status: z.string().optional(),
});

async function list(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;
  const invoices = await db.invoice.findMany({
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { sale: { include: { customer: true } }, serviceOrder: true },
  });
  const total = await db.invoice.count();
  return listResponse(invoices, total, page, pageSize);
}

async function create(req: NextRequest) {
  const body = invoiceSchema.parse(await req.json());
  const count = await db.invoice.count();
  const invoiceNo = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(5, "0")}`;
  const invoice = await db.invoice.create({
    data: { ...body, invoiceNo, paid: body.paid ?? 0 },
    include: { sale: true, serviceOrder: true },
  });
  return okResponse(invoice, "Invoice dibuat");
}

async function getOne(id: string) {
  const inv = await db.invoice.findUnique({ where: { id }, include: { sale: true, serviceOrder: true } });
  if (!inv) return errResponse("Invoice tidak ditemukan", 404);
  return okResponse(inv);
}

async function updateOne(id: string, req: NextRequest) {
  const body = invoiceSchema.partial().parse(await req.json());
  const invoice = await db.invoice.update({ where: { id }, data: body });
  return okResponse(invoice, "Invoice diperbarui");
}

async function removeOne(id: string) {
  await db.invoice.delete({ where: { id } });
  return okResponse(null, "Invoice dihapus");
}

export const { GET, POST, PATCH, DELETE } = crudRoute({ list, get: getOne, create, update: updateOne, remove: removeOne });
