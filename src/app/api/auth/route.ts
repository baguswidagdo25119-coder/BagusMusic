import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword, signAccessToken, signRefreshToken, verifyToken } from "@/lib/auth";
import { z } from "zod";

const registerSchema = z.object({
  action: z.literal("register"),
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.enum(["CUSTOMER", "KASIR", "TEKNISI", "ADMIN", "OWNER"]).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

const loginSchema = z.object({
  action: z.literal("login"),
  email: z.string().email(),
  password: z.string(),
});

const meSchema = z.object({ action: z.literal("me") });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === "register") {
      const { email, password, name, role, phone, address } = registerSchema.parse(body);
      const existing = await db.user.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json({ success: false, error: "Email sudah terdaftar" }, { status: 409 });
      }
      const user = await db.user.create({
        data: { email, password: await hashPassword(password), name, role: (role ?? "CUSTOMER") as any, phone, address },
      });
      if (role === "CUSTOMER" || !role) {
        await db.customer.create({ data: { userId: user.id, name, whatsapp: phone ?? "", email } });
      }
      const accessToken = await signAccessToken({ sub: user.id, email: user.email, role: user.role });
      const refreshToken = await signRefreshToken({ sub: user.id });
      const res = NextResponse.json({
        success: true,
        data: { user: { id: user.id, email: user.email, name: user.name, role: user.role }, accessToken, refreshToken },
      });
      res.cookies.set("bm_token", accessToken, {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60,
      });
      return res;
    }

    if (body.action === "login") {
      const { email, password } = loginSchema.parse(body);
      const user = await db.user.findUnique({ where: { email } });
      if (!user || !user.isActive) {
        return NextResponse.json({ success: false, error: "Email atau password salah" }, { status: 401 });
      }
      const ok = await verifyPassword(password, user.password);
      if (!ok) {
        return NextResponse.json({ success: false, error: "Email atau password salah" }, { status: 401 });
      }
      const accessToken = await signAccessToken({ sub: user.id, email: user.email, role: user.role });
      const refreshToken = await signRefreshToken({ sub: user.id });
      const res = NextResponse.json({
        success: true,
        data: { user: { id: user.id, email: user.email, name: user.name, role: user.role }, accessToken, refreshToken },
      });
      res.cookies.set("bm_token", accessToken, {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60,
      });
      return res;
    }

    if (body.action === "me") {
      const auth = req.headers.get("authorization");
      if (!auth?.startsWith("Bearer ")) {
        return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
      }
      const payload = verifyToken(auth.slice(7));
      if (!payload) {
        return NextResponse.json({ success: false, error: "Token tidak valid" }, { status: 401 });
      }
      const user = await db.user.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, name: true, role: true } });
      if (!user) return NextResponse.json({ success: false, error: "User tidak ditemukan" }, { status: 404 });
      return NextResponse.json({ success: true, data: { user } });
    }

    return NextResponse.json({ success: false, error: "Action tidak dikenal" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message ?? "Gagal memproses auth" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = req.headers.get("authorization");
    if (!auth?.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const payload = verifyToken(auth.slice(7));
    if (!payload) {
      return NextResponse.json({ success: false, error: "Token tidak valid" }, { status: 401 });
    }
    const user = await db.user.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, name: true, role: true } });
    if (!user) return NextResponse.json({ success: false, error: "User tidak ditemukan" }, { status: 404 });
    return NextResponse.json({ success: true, data: { user } });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message ?? "Gagal memuat user" }, { status: 500 });
  }
}

export async function PATCH() {
  return NextResponse.json({ success: false, error: "Method tidak digunakan" }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ success: false, error: "Method tidak digunakan" }, { status: 405 });
}
