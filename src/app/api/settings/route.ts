import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const settings = await db.settings.findMany();
    const map: Record<string, string> = {};
    for (const s of settings) map[s.key] = s.value;
    return NextResponse.json({ success: true, data: map });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message ?? "Gagal memuat pengaturan" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body: Record<string, string> = await req.json();
    for (const [key, value] of Object.entries(body)) {
      await db.settings.upsert({ where: { key }, update: { value }, create: { key, value } });
    }
    return NextResponse.json({ success: true, message: "Pengaturan disimpan" });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message ?? "Gagal menyimpan pengaturan" }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
export async function DELETE() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
