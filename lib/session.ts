import "server-only";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

// Passwords hashed with scrypt, login session kept in a signed cookie for 7 days

const hash = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;
const cookieName = "session";
const maxAge = 60 * 60 * 24 * 7;

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await hash(password, salt, 64)).toString("hex")}`;
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const expected = Buffer.from(key, "hex");
  const actual = await hash(password, salt, 64);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

const sign = (value: string) => createHmac("sha256", process.env.SESSION_SECRET!).update(value).digest("base64url");

export async function startSession(userId: string) {
  const value = `${userId}.${Math.floor(Date.now() / 1000) + maxAge}`;
  (await cookies()).set(cookieName, `${value}.${sign(value)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function endSession() {
  (await cookies()).delete(cookieName);
}

export async function sessionUserId() {
  const raw = (await cookies()).get(cookieName)?.value;
  if (!raw) return null;

  const [userId, expires, signature] = raw.split(".");
  if (!userId || !expires || !signature) return null;
  const expected = Buffer.from(sign(`${userId}.${expires}`));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  if (Number(expires) < Date.now() / 1000) return null;
  return userId;
}
