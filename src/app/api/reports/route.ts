import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "sales";
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const sales = await db.sale.aggregate({ _sum: { total: true }, where: { createdAt: { gte: startOfMonth } } });
    const expenses = await db.expense.aggregate({ _sum: { amount: true }, where: { date: { gte: startOfMonth } } });
    const countSales = await db.sale.count({ where: { createdAt: { gte: startOfMonth } } });
    const countBookings = await db.booking.count();
    const lowStock = await db.inventory.count({ where: { stock: { lt: 1 } } });

    const revenue = Number(sales._sum.total || 0);
    const expense = Number(expenses._sum.amount || 0);

    const data = {
      sales: { total: revenue, count: countSales },
      expenses: { total: expense, count: await db.expense.count() },
      profit: revenue - expense,
      bookings: countBookings,
      lowStock,
      customers: await db.customer.count(),
    };

    return NextResponse.json({ success: true, data, type });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message ?? "Gagal memuat laporan" }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
export async function PATCH() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
export async function DELETE() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
