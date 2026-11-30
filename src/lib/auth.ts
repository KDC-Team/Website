import "server-only";
import { scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, createSessionToken, verifySessionToken } from "./session";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number, opts: object) => Promise<Buffer>;

/** True once ADMIN_USERNAME, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET are all set. */
export function adminConfigured() {
  return Boolean(
    process.env.ADMIN_USERNAME &&
      process.env.ADMIN_PASSWORD_HASH?.startsWith("scrypt$") &&
      (process.env.ADMIN_SESSION_SECRET ?? "").length >= 32,
  );
}

/**
 * Verifies against ADMIN_PASSWORD_HASH, formatted `scrypt$N$r$p$<salt b64>$<hash b64>`
 * (generate it with `npm run admin:setup`). Constant-time comparison throughout.
 */
async function passwordMatches(password: string) {
  const parts = (process.env.ADMIN_PASSWORD_HASH ?? "").split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, N, r, p, salt, hash] = parts;
  const expected = Buffer.from(hash, "base64");
  const actual = await scrypt(password, Buffer.from(salt, "base64"), expected.length, {
    N: Number(N),
    r: Number(r),
    p: Number(p),
    maxmem: 256 * 1024 * 1024,
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

// --- Brute-force protection ---------------------------------------------------
// Five failed attempts from one address locks it out for 15 minutes. This is per server instance;
// combined with scrypt's cost and the forced delay it makes online guessing impractical.

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const failures = new Map<string, { count: number; first: number }>();

async function clientKey() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "local").trim();
}

function lockedOut(ip: string) {
  const f = failures.get(ip);
  if (!f) return false;
  if (Date.now() - f.first > WINDOW_MS) {
    failures.delete(ip);
    return false;
  }
  return f.count >= MAX_FAILURES;
}

function recordFailure(ip: string) {
  const f = failures.get(ip);
  if (!f || Date.now() - f.first > WINDOW_MS) failures.set(ip, { count: 1, first: Date.now() });
  else f.count++;
  if (failures.size > 10_000) failures.clear();
}

export type LoginResult = { ok: true } | { ok: false; error: string };

export async function login(username: string, password: string): Promise<LoginResult> {
  if (!adminConfigured()) return { ok: false, error: "The admin portal has not been set up on this server yet." };
  const ip = await clientKey();
  if (lockedOut(ip)) return { ok: false, error: "Too many attempts. Please wait 15 minutes and try again." };

  const userOk = safeEqual(username.trim().toLowerCase(), process.env.ADMIN_USERNAME!.toLowerCase());
  const passOk = await passwordMatches(password); // always run, so timing doesn't reveal the username
  if (!userOk || !passOk) {
    recordFailure(ip);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: false, error: "That username and password don't match." };
  }
  failures.delete(ip);

  const jar = await cookies();
  jar.set(SESSION_COOKIE, await createSessionToken(process.env.ADMIN_USERNAME!), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  return { ok: true };
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function currentAdmin() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Call at the top of every admin page, server action and API route (middleware is only the first gate). */
export async function requireAdmin() {
  const user = await currentAdmin();
  if (!user) redirect("/admin/login");
  return user;
}
