import "server-only";
import { unstable_cache } from "next/cache";
import { seedGallery, seedProjects, sectors } from "@/content/site";
import type { GalleryImage, GallerySpan, Project, SectorSlug } from "@/content/types";
import { isBlobUrl, readDoc, writeDoc } from "./store";

/**
 * Admin-managed content: projects and the Studio gallery.
 * Pages read through the cached getters; saving from the admin portal invalidates the
 * `content` tag so the live site picks the change up on the next request.
 */

export const CONTENT_TAG = "content";

type Doc<T> = { updatedAt: string; items: T[] };

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => (await readDoc<Doc<Project>>("projects"))?.items ?? seedProjects,
  ["projects"],
  { tags: [CONTENT_TAG] },
);

export const getGallery = unstable_cache(
  async (): Promise<GalleryImage[]> => (await readDoc<Doc<GalleryImage>>("gallery"))?.items ?? seedGallery,
  ["gallery"],
  { tags: [CONTENT_TAG] },
);

/** Uncached reads for the admin portal, so it always shows the latest saved state. */
export async function loadProjects() {
  return (await readDoc<Doc<Project>>("projects"))?.items ?? seedProjects;
}
export async function loadGallery() {
  return (await readDoc<Doc<GalleryImage>>("gallery"))?.items ?? seedGallery;
}

export async function storeProjects(items: Project[]) {
  await writeDoc("projects", { updatedAt: new Date().toISOString(), items } satisfies Doc<Project>);
}
export async function storeGallery(items: GalleryImage[]) {
  await writeDoc("gallery", { updatedAt: new Date().toISOString(), items } satisfies Doc<GalleryImage>);
}

/** Homepage "Selected work": the first five featured projects, or the first five overall. */
export function homepageSelection(projects: Project[]) {
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, 5);
}

// ---------------------------------------------------------------------------
// Validation. Everything coming from the admin portal passes through here.

export class ValidationError extends Error {}

const sectorSlugs = new Set<string>(sectors.map((s) => s.slug));
const spans = new Set<GallerySpan>(["wide", "tall", "big"]);

function text(v: unknown, field: string, { max = 200, required = false } = {}): string | undefined {
  const s = typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "";
  if (!s) {
    if (required) throw new ValidationError(`${field} is required.`);
    return undefined;
  }
  if (s.length > max) throw new ValidationError(`${field} must be ${max} characters or fewer.`);
  return s;
}

function paragraphs(v: unknown, field: string, max = 4000): string | undefined {
  const s = typeof v === "string" ? v.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() : "";
  if (!s) return undefined;
  if (s.length > max) throw new ValidationError(`${field} must be ${max} characters or fewer.`);
  return s;
}

/** Only images the site itself serves: bundled /images/, local /media/ uploads, or our Blob store. */
export function imageUrl(v: unknown, field: string): string {
  const s = typeof v === "string" ? v.trim() : "";
  const ok = /^\/(images|media)\/[\w\-./]+\.(jpe?g|png|webp)$/i.test(s) && !s.includes("..");
  if (ok || (isBlobUrl(s) && s.startsWith("https://"))) return s;
  throw new ValidationError(`${field}: please upload the image again.`);
}

export function slugify(name: string) {
  return (
    name
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "project"
  );
}

export function uniqueSlug(base: string, taken: Set<string>) {
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export type ProjectInput = {
  name: unknown;
  sector: unknown;
  location?: unknown;
  area?: unknown;
  description?: unknown;
  image: unknown;
  images?: unknown;
  featured?: unknown;
};

export function cleanProject(input: ProjectInput): Omit<Project, "id" | "slug"> {
  const sector = typeof input.sector === "string" ? input.sector : "";
  if (!sectorSlugs.has(sector)) throw new ValidationError("Please choose a sector.");
  const images = Array.isArray(input.images) ? input.images : [];
  if (images.length > 40) throw new ValidationError("A project can have up to 40 additional photos.");
  const out: Omit<Project, "id" | "slug"> = {
    name: text(input.name, "Project name", { required: true, max: 140 })!,
    sector: sector as SectorSlug,
    location: text(input.location, "Location", { max: 120 }),
    area: text(input.area, "Area", { max: 60 }),
    description: paragraphs(input.description, "Description"),
    image: imageUrl(input.image, "Cover photo"),
    images: images.map((u, i) => imageUrl(u, `Photo ${i + 1}`)),
    featured: input.featured === true,
  };
  // Drop empty optional fields so the stored JSON stays tidy.
  for (const k of Object.keys(out) as (keyof typeof out)[]) if (out[k] === undefined) delete out[k];
  if (!out.images?.length) delete out.images;
  if (!out.featured) delete out.featured;
  return out;
}

export function cleanGallery(input: unknown): GalleryImage[] {
  if (!Array.isArray(input)) throw new ValidationError("Nothing to save.");
  if (input.length > 200) throw new ValidationError("The gallery can hold up to 200 photos.");
  const seen = new Set<string>();
  return input.map((raw, i) => {
    const it = (raw ?? {}) as Record<string, unknown>;
    const id = typeof it.id === "string" && /^[\w-]{1,64}$/.test(it.id) && !seen.has(it.id) ? it.id : crypto.randomUUID();
    seen.add(id);
    const caption = text(it.caption, `Photo ${i + 1} caption`, { max: 120 });
    const item: GalleryImage = {
      id,
      src: imageUrl(it.src, `Photo ${i + 1}`),
      // Alt text is required for accessibility; fall back to the caption.
      alt: text(it.alt, `Photo ${i + 1} description`, { max: 240 }) ?? caption ?? "Photograph of the KDC studio",
    };
    if (caption) item.caption = caption;
    if (typeof it.span === "string" && spans.has(it.span as GallerySpan)) item.span = it.span as GallerySpan;
    return item;
  });
}
