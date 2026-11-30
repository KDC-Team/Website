import sharp from "sharp";
import { currentAdmin } from "@/lib/auth";
import { putImage } from "@/lib/store";

export const runtime = "nodejs";

// The browser shrinks photos to 2400px before sending, so real uploads are ~0.5–2 MB.
// Vercel caps request bodies at 4.5 MB.
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_EDGE = 2400;

export async function POST(req: Request) {
  if (!(await currentAdmin())) return Response.json({ error: "Please sign in again." }, { status: 401 });

  // Same-origin only (the session cookie is SameSite=Strict as well).
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    return Response.json({ error: "Upload refused." }, { status: 403 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "That photo is too large (4 MB max)." }, { status: 413 });

  try {
    // Re-encoding proves it's a real image, normalises orientation and strips EXIF/GPS metadata.
    const out = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 80_000_000 })
      .rotate()
      .resize(MAX_EDGE, MAX_EDGE, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toBuffer({ resolveWithObject: true });
    const url = await putImage(out.data);
    return Response.json({ url, width: out.info.width, height: out.info.height });
  } catch {
    return Response.json({ error: "That file isn't a photo we can use. Try a JPG, PNG or WebP." }, { status: 415 });
  }
}
