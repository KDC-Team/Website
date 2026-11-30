import { readFile } from "node:fs/promises";
import { localMediaPath } from "@/lib/store";

export const runtime = "nodejs";

/** Serves photos uploaded through the admin portal when the site stores files on its own disk. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const file = localMediaPath((await params).path.join("/"));
  if (!file) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(file);
    const type = file.endsWith(".png") ? "image/png" : file.endsWith(".webp") ? "image/webp" : "image/jpeg";
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        // Upload names are random and never reused, so they can be cached forever.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
