"use client";

/**
 * Shrinks a photo in the browser (camera originals are 10–25 MB) and uploads it.
 * Returns the public URL of the stored image.
 */
const MAX_EDGE = 2400;

async function shrink(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`"${file.name}" couldn't be read. Please use a JPG, PNG or WebP photo.`);
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.88));
  if (!blob) throw new Error(`"${file.name}" couldn't be prepared for upload.`);
  return blob;
}

export async function uploadPhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error(`"${file.name}" isn't a photo.`);
  const body = new FormData();
  body.append("file", await shrink(file), file.name.replace(/\.\w+$/, "") + ".jpg");
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (res.status === 401) throw new Error("Your session has expired. Please sign in again.");
  if (!res.ok || !json.url) throw new Error(json.error ?? `"${file.name}" couldn't be uploaded.`);
  return json.url;
}

/** Uploads several photos, two at a time, reporting progress. Failed files are reported, not fatal. */
export async function uploadPhotos(files: File[], onProgress?: (done: number, total: number) => void) {
  const urls: string[] = [];
  const errors: string[] = [];
  let done = 0;
  const queue = [...files.entries()];
  const results: (string | null)[] = new Array(files.length).fill(null);
  await Promise.all(
    [0, 1].map(async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [i, f] = next;
        try {
          results[i] = await uploadPhoto(f);
        } catch (e) {
          errors.push((e as Error).message);
        }
        onProgress?.(++done, files.length);
      }
    }),
  );
  for (const r of results) if (r) urls.push(r);
  return { urls, errors };
}
