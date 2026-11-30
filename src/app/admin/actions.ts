"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { login, logout, requireAdmin } from "@/lib/auth";
import {
  CONTENT_TAG,
  ValidationError,
  cleanGallery,
  cleanProject,
  loadGallery,
  loadProjects,
  slugify,
  storeGallery,
  storeProjects,
  uniqueSlug,
  type ProjectInput,
} from "@/lib/content";
import { deleteImage, isUploadedUrl } from "@/lib/store";
import { ENQUIRY_STATUSES, removeEnquiry, setEnquiryStatus, type EnquiryStatus } from "@/lib/enquiries";
import type { GalleryImage, Project } from "@/content/types";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

// --- Session -------------------------------------------------------------------

export async function loginAction(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const res = await login(String(form.get("username") ?? ""), String(form.get("password") ?? ""));
  if (!res.ok) return res;
  redirect("/admin");
}

export async function logoutAction() {
  await logout();
  redirect("/admin/login");
}

// --- Helpers -------------------------------------------------------------------

/** Make the live site pick up the change on its next request. */
function publish() {
  revalidateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

const urlsOf = (projects: Project[], gallery: GalleryImage[]) =>
  new Set([...projects.flatMap((p) => [p.image, ...(p.images ?? [])]), ...gallery.map((g) => g.src)]);

/** Deletes uploaded photos that nothing on the site uses any more. Bundled /images/ files are never touched. */
async function deleteOrphans(before: Set<string>, after: Set<string>) {
  await Promise.all([...before].filter((u) => !after.has(u) && isUploadedUrl(u)).map((u) => deleteImage(u)));
}

async function guarded(fn: () => Promise<ActionResult>): Promise<ActionResult> {
  await requireAdmin();
  try {
    return await fn();
  } catch (e) {
    if (e instanceof ValidationError) return { ok: false, error: e.message };
    console.error("[admin]", e);
    return { ok: false, error: "Something went wrong while saving. Please try again." };
  }
}

// --- Gallery -------------------------------------------------------------------

export async function saveGalleryAction(items: unknown): Promise<ActionResult> {
  return guarded(async () => {
    const next = cleanGallery(items);
    const [projects, prev] = await Promise.all([loadProjects(), loadGallery()]);
    await storeGallery(next);
    await deleteOrphans(urlsOf(projects, prev), urlsOf(projects, next));
    publish();
    return { ok: true };
  });
}

// --- Projects ------------------------------------------------------------------

export async function saveProjectAction(id: string | null, input: ProjectInput): Promise<ActionResult> {
  return guarded(async () => {
    const data = cleanProject(input);
    const [projects, gallery] = await Promise.all([loadProjects(), loadGallery()]);
    const before = urlsOf(projects, gallery);
    const index = id ? projects.findIndex((p) => p.id === id) : -1;
    if (id && index < 0) return { ok: false, error: "This project no longer exists. It may have been deleted." };

    const taken = new Set(projects.filter((p) => p.id !== id).map((p) => p.slug));
    let next: Project[];
    let savedId: string;
    if (index >= 0) {
      const old = projects[index];
      // Keep the URL stable unless the name changed.
      const slug = old.name === data.name ? old.slug : uniqueSlug(slugify(data.name), taken);
      next = projects.map((p, i) => (i === index ? { id: old.id, slug, ...data } : p));
      savedId = old.id;
    } else {
      savedId = crypto.randomUUID();
      // New projects go to the top of the Work page.
      next = [{ id: savedId, slug: uniqueSlug(slugify(data.name), taken), ...data }, ...projects];
    }
    await storeProjects(next);
    await deleteOrphans(before, urlsOf(next, gallery));
    publish();
    return { ok: true, id: savedId };
  });
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  return guarded(async () => {
    const [projects, gallery] = await Promise.all([loadProjects(), loadGallery()]);
    const next = projects.filter((p) => p.id !== id);
    if (next.length === projects.length) return { ok: false, error: "That project was already deleted." };
    await storeProjects(next);
    await deleteOrphans(urlsOf(projects, gallery), urlsOf(next, gallery));
    publish();
    return { ok: true };
  });
}

export async function moveProjectAction(id: string, direction: -1 | 1): Promise<ActionResult> {
  return guarded(async () => {
    const projects = await loadProjects();
    const i = projects.findIndex((p) => p.id === id);
    const j = i + (direction === -1 ? -1 : 1);
    if (i < 0 || j < 0 || j >= projects.length) return { ok: true };
    const next = [...projects];
    [next[i], next[j]] = [next[j], next[i]];
    await storeProjects(next);
    publish();
    return { ok: true };
  });
}

// --- Enquiries -----------------------------------------------------------------

export async function setEnquiryStatusAction(id: string, status: EnquiryStatus): Promise<ActionResult> {
  return guarded(async () => {
    if (!ENQUIRY_STATUSES.includes(status)) return { ok: false, error: "Unknown status." };
    await setEnquiryStatus(id, status);
    revalidatePath("/admin", "layout");
    return { ok: true };
  });
}

export async function deleteEnquiryAction(id: string): Promise<ActionResult> {
  return guarded(async () => {
    await removeEnquiry(id);
    revalidatePath("/admin", "layout");
    return { ok: true };
  });
}
