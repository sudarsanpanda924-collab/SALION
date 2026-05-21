import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const adminCookie = "aura_admin_session";
const sessionSeed = "aura-salon-admin-v1";

function adminToken() {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return null;
  }

  return createHmac("sha256", password).update(sessionSeed).digest("hex");
}

function safeCompare(value: string, expected: string) {
  const left = Buffer.from(value);
  const right = Buffer.from(expected);

  return left.length === right.length && timingSafeEqual(left, right);
}

export async function isAdminAuthenticated() {
  const token = adminToken();

  if (!token) {
    return false;
  }

  const cookieStore = await cookies();
  const value = cookieStore.get(adminCookie)?.value;

  return Boolean(value && safeCompare(value, token));
}

export async function createAdminSession(password: string) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const token = adminToken();

  if (!configuredPassword || !token || password !== configuredPassword) {
    return false;
  }

  const cookieStore = await cookies();
  cookieStore.set(adminCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 8,
  });

  return true;
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(adminCookie);
}
