import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const SESSION_COOKIE = "elfosa_session";
const SECRET =
  process.env.AUTH_SECRET || "elfosa-fokussalam-upi-pwk-2026-secure-session-key";

export interface SessionPayload {
  userId: string;
  role: string;
  exp: number;
}

function sign(data: string): string {
  return crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
}

export function createSessionToken(userId: string, role: string): string {
  const payload: SessionPayload = {
    userId,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const [encoded, signature] = token.split(".");
    if (!encoded || !signature) return null;
    const expected = sign(encoded);
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
      return null;
    }
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string, role: string) {
  const token = createSessionToken(userId, role);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    include: {
      halaqah: {
        include: {
          mentor: {
            select: { id: true, name: true, email: true, jenjang: true },
          },
        },
      },
    },
  });
  return user;
}

export function calculateMutabaahScore(data: {
  sholatWajib: number;
  tilawahHalaman: number;
  sholatDhuha: boolean;
  qiyamulLail: boolean;
  dzikirPagiPetang: boolean;
  puasaSunnah: boolean;
  infaqSedekah: boolean;
  kajianMentoring: boolean;
}): number {
  let score = 0;
  score += Math.min(5, Math.max(0, data.sholatWajib)) * 8; // max 40
  score += data.tilawahHalaman >= 4 ? 15 : data.tilawahHalaman >= 2 ? 10 : data.tilawahHalaman >= 1 ? 6 : 0; // max 15
  if (data.sholatDhuha) score += 10;
  if (data.qiyamulLail) score += 10;
  if (data.dzikirPagiPetang) score += 8;
  if (data.puasaSunnah) score += 5;
  if (data.infaqSedekah) score += 5;
  if (data.kajianMentoring) score += 7;
  return Math.min(100, score);
}
