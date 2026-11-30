/**
 * Admin session tokens: `<payload>.<signature>`, HMAC-SHA256 signed with ADMIN_SESSION_SECRET.
 * Uses Web Crypto only, so it runs in both middleware (edge) and server code (node).
 */

export const SESSION_COOKIE = "kdc_admin";
export const SESSION_TTL_SECONDS = 8 * 60 * 60; // one working day

type Payload = { u: string; exp: number };

const enc = new TextEncoder();

function b64url(bytes: Uint8Array) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET ?? "";
  return s.length >= 32 ? s : null;
}

async function key(s: string) {
  return crypto.subtle.importKey("raw", enc.encode(s), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function createSessionToken(username: string) {
  const s = secret();
  if (!s) throw new Error("ADMIN_SESSION_SECRET is not set (or shorter than 32 characters).");
  const payload: Payload = { u: username, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await key(s), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

/** Returns the signed-in username, or null for a missing, forged or expired token. */
export async function verifySessionToken(token: string | undefined | null): Promise<string | null> {
  const s = secret();
  if (!s || !token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(s), fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Payload;
    if (typeof payload.exp !== "number" || payload.exp < Date.now() / 1000) return null;
    // A session is only valid for the currently configured admin account.
    if (payload.u !== process.env.ADMIN_USERNAME) return null;
    return payload.u;
  } catch {
    return null;
  }
}
