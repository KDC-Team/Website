import "server-only";
import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Where admin-managed content lives.
 *
 * - On Vercel (or anywhere `BLOB_READ_WRITE_TOKEN` is set): a Vercel Blob store. JSON documents are
 *   overwritten in place and read back bypassing the CDN; uploaded photos get unique, immutable URLs.
 * - Otherwise: the local `storage/` folder (or `CONTENT_DIR`). Uploads are served by `/media/[...path]`.
 *   Use this for local development or a self-hosted `next start` on a server with a persistent disk.
 */

const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const localRoot = () => path.resolve(process.env.CONTENT_DIR || path.join(process.cwd(), "storage"));

/** Public URL prefix for locally stored uploads. */
export const LOCAL_MEDIA_PREFIX = "/media/";

export function isBlobUrl(url: string) {
  try {
    return new URL(url).hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}

/** True for files this store created (and may therefore delete). Seed images under /images/ never are. */
export function isUploadedUrl(url: string) {
  return url.startsWith(LOCAL_MEDIA_PREFIX) || isBlobUrl(url);
}

export async function readDoc<T>(name: string): Promise<T | null> {
  if (blobEnabled()) {
    const { get } = await import("@vercel/blob");
    const res = await get(`content/${name}.json`, { access: "public", useCache: false }).catch(() => null);
    if (!res?.stream) return null;
    return JSON.parse(await new Response(res.stream).text()) as T;
  }
  try {
    return JSON.parse(await readFile(path.join(localRoot(), "content", `${name}.json`), "utf8")) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

/** Writes a document, keeping a timestamped copy under content/history/ so nothing is ever lost. */
export async function writeDoc(name: string, data: unknown) {
  const body = JSON.stringify(data, null, 2);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  if (blobEnabled()) {
    const { put } = await import("@vercel/blob");
    const opts = { access: "public" as const, contentType: "application/json", addRandomSuffix: false };
    await put(`content/${name}.json`, body, { ...opts, allowOverwrite: true, cacheControlMaxAge: 60 });
    await put(`content/history/${name}-${stamp}.json`, body, opts);
    return;
  }
  const dir = path.join(localRoot(), "content");
  await mkdir(path.join(dir, "history"), { recursive: true });
  await writeFile(path.join(dir, `${name}.json`), body);
  await writeFile(path.join(dir, "history", `${name}-${stamp}.json`), body);
}

/** Stores an already-processed JPEG and returns its public URL. */
export async function putImage(data: Buffer): Promise<string> {
  const now = new Date();
  const key = `uploads/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.jpg`;
  if (blobEnabled()) {
    const { put } = await import("@vercel/blob");
    const blob = await put(key, data, { access: "public", contentType: "image/jpeg", addRandomSuffix: false });
    return blob.url;
  }
  const file = path.join(localRoot(), key);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
  return LOCAL_MEDIA_PREFIX + key.slice("uploads/".length);
}

export async function deleteImage(url: string) {
  if (!isUploadedUrl(url)) return;
  if (isBlobUrl(url)) {
    if (!blobEnabled()) return;
    const { del } = await import("@vercel/blob");
    await del(url).catch(() => {});
    return;
  }
  const file = localMediaPath(url.slice(LOCAL_MEDIA_PREFIX.length));
  if (file) await rm(file, { force: true });
}

// ---------------------------------------------------------------------------
// Private records (contact enquiries). One file per record, so concurrent submissions never clash.
// Locally they live in storage/records/<collection>/. On Vercel Blob, whose files are publicly
// readable by URL, each record is AES-256-GCM encrypted with DATA_ENCRYPTION_KEY and stored under
// a random name; without the key the files are unreadable.

const RECORD_ID = /^[0-9]{13}-[0-9a-f-]{36}$/;

/** Time-sortable, unguessable id. */
export function newRecordId() {
  return `${Date.now()}-${randomUUID()}`;
}

function encryptionKey(): Buffer {
  const raw = process.env.DATA_ENCRYPTION_KEY ?? "";
  const key = Buffer.from(raw, "base64");
  if (key.length !== 32) {
    throw new Error("DATA_ENCRYPTION_KEY must be 32 random bytes, base64-encoded (run `npm run admin:setup`).");
  }
  return key;
}

function seal(plain: string): Buffer {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const body = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]);
}

function open(sealed: Buffer): string {
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), sealed.subarray(0, 12));
  decipher.setAuthTag(sealed.subarray(12, 28));
  return Buffer.concat([decipher.update(sealed.subarray(28)), decipher.final()]).toString("utf8");
}

const recordDir = (collection: string) => path.join(localRoot(), "records", collection);

export async function putRecord(collection: string, id: string, data: unknown) {
  if (!RECORD_ID.test(id)) throw new Error("Bad record id");
  const json = JSON.stringify(data);
  if (blobEnabled()) {
    const { put } = await import("@vercel/blob");
    await put(`records/${collection}/${id}.bin`, seal(json), {
      access: "public",
      contentType: "application/octet-stream",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
    return;
  }
  await mkdir(recordDir(collection), { recursive: true });
  await writeFile(path.join(recordDir(collection), `${id}.json`), json);
}

export async function listRecords<T>(collection: string, limit = 1000): Promise<T[]> {
  if (blobEnabled()) {
    const { list, get } = await import("@vercel/blob");
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: `records/${collection}/`, cursor, limit: 1000 });
      paths.push(...page.blobs.map((b) => b.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor && paths.length < limit);
    const newest = paths.sort().reverse().slice(0, limit);
    const out = await Promise.all(
      newest.map(async (p) => {
        const res = await get(p, { access: "public", useCache: false }).catch(() => null);
        if (!res?.stream) return null;
        try {
          return JSON.parse(open(Buffer.from(await new Response(res.stream).arrayBuffer()))) as T;
        } catch {
          return null; // unreadable (e.g. key changed)
        }
      }),
    );
    return out.filter((r): r is Awaited<T> => r !== null) as T[];
  }
  let files: string[];
  try {
    files = await readdir(recordDir(collection));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
  const newest = files.filter((f) => f.endsWith(".json")).sort().reverse().slice(0, limit);
  return Promise.all(newest.map(async (f) => JSON.parse(await readFile(path.join(recordDir(collection), f), "utf8")) as T));
}

export async function deleteRecord(collection: string, id: string) {
  if (!RECORD_ID.test(id)) return;
  if (blobEnabled()) {
    const { del } = await import("@vercel/blob");
    await del(`records/${collection}/${id}.bin`).catch(() => {});
    return;
  }
  await rm(path.join(recordDir(collection), `${id}.json`), { force: true });
}

/** True when records can be stored here: locally always, on Blob only with an encryption key. */
export function recordsAvailable() {
  if (!blobEnabled()) return true;
  try {
    encryptionKey();
    return true;
  } catch {
    return false;
  }
}

/** Resolves a /media/ sub-path to a file inside storage/uploads, refusing anything that escapes it. */
export function localMediaPath(sub: string): string | null {
  const base = path.join(localRoot(), "uploads");
  const file = path.resolve(base, sub);
  if (!file.startsWith(base + path.sep) || !/\.(jpe?g|png|webp)$/i.test(file)) return null;
  return file;
}
