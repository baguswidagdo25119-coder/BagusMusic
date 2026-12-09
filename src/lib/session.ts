import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export const TOKEN_COOKIE = "bm_token";

export async function getToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(TOKEN_COOKIE)?.value ?? null;
  } catch {
    return null;
  }
}

export async function getSession() {
  const token = await getToken();
  if (!token) return null;
  return await verifyToken(token);
}
