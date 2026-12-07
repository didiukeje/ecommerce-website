import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

const COOKIE = "pebbles_admin";

async function sign(value: string) {
  const secret = process.env.AUTH_SECRET || "dev-secret";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  const sig = Buffer.from(signature).toString("base64url");
  return `${value}.${sig}`;
}

async function verify(token: string) {
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return null;
  const value = token.slice(0, lastDot);
  const expected = await sign(value);
  return expected === token ? value : null;
}

export async function loginAdmin(email: string, password: string) {
  const user = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) return { ok: false as const, error: "Invalid email or password." };
  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return { ok: false as const, error: "Invalid email or password." };
  const token = await sign(`${user.id}:${Date.now()}`);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true as const };
}

export async function logoutAdmin() {
  (await cookies()).delete(COOKIE);
}

export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const value = await verify(token);
  if (!value) return null;
  const id = value.split(":")[0];
  return prisma.adminUser.findUnique({ where: { id } });
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
