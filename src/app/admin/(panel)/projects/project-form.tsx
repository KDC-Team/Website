"use client";
/* eslint-disable @next/next/no-img-element -- admin thumbnails, no optimisation needed */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Project } from "@/content/types";
import { deleteProjectAction, saveProjectAction } from "../../actions";
import { uploadPhotos } from "../../upload";
import { btnDanger, btnSmall, card, hint, input, label } from "../../ui";
import { SaveBar, useUnsavedWarning } from "../save-bar";

type Draft = {
  name: string;
  sector: string;
  location: string;
  area: string;
  description: string;
  image: string;
  images: string[];
  featured: boolean;
};

const toDraft = (p?: Project): Draft => ({
  name: p?.name ?? "",
  sector: p?.sector ?? "",
  location: p?.location ?? "",
  area: p?.area ?? "",
  description: p?.description ?? "",
  image: p?.image ?? "",
  images: p?.images ?? [],
  featured: p?.featured ?? false,
});

export function ProjectForm({
  project,
  sectors,
}: {
  project?: Project;
  sectors: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const initial = toDraft(project);
  const [saved, setSaved] = useState(initial);
  const [d, setD] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const moreInput = useRef<HTMLInputElement>(null);

  const dirty = JSON.stringify(d) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));

  async function upload(files: FileList | null, target: "cover" | "more") {
    if (!files?.length) return;
    setError(null);
    setUploading(`Uploading 0 of ${files.length}…`);
    const list = target === "cover" ? [files[0]] : [...files];
    const { urls, errors } = await uploadPhotos(list, (n, t) => setUploading(`Uploading ${n} of ${t}…`));
    setUploading(null);
    if (coverInput.current) coverInput.current.value = "";
    if (moreInput.current) moreInput.current.value = "";
    if (target === "cover" && urls[0]) set("image", urls[0]);
    if (target === "more") setD((x) => ({ ...x, images: [...x.images, ...urls] }));
    if (errors.length) setError(errors.join(" "));
  }

  const moveImage = (i: number, delta: number) =>
    setD((x) => {
      const images = [...x.images];
      [images[i], images[i + delta]] = [images[i + delta], images[i]];
      return { ...x, images };
    });
  const makeCover = (i: number) =>
    setD((x) => {
      const images = [...x.images];
      const [picked] = images.splice(i, 1, ...(x.image ? [x.image] : []));
      return { ...x, image: picked, images };
    });

  async function save() {
    if (!d.name.trim()) return setError("Please give the project a name.");
    if (!d.sector) return setError("Please choose a sector.");
    if (!d.image) return setError("Please add a cover photo.");
    setSaving(true);
    setError(null);
    const res = await saveProjectAction(project?.id ?? null, d);
    setSaving(false);
    if (!res.ok) return setError(res.error);
    setSaved(d);
    router.push("/admin/projects?saved=1");
    router.refresh();
  }

  async function remove() {
    if (!project || !confirm(`Delete “${project.name}”? It will be removed from the website, along with any photos uploaded for it.`)) return;
    setSaving(true);
    const res = await deleteProjectAction(project.id);
    setSaving(false);
    if (!res.ok) return setError(res.error);
    setSaved(d); // nothing left to warn about
    router.push("/admin/projects?deleted=1");
    router.refresh();
  }

  return (
    <>
      <Link href="/admin/projects" className="text-[14px] text-ink-2 hover:text-ink">
        ← All projects
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-[2.6rem] leading-tight">{project ? "Edit project" : "New project"}</h1>
        {project ? (
          <a href={`/work/${project.sector}/${project.slug}`} target="_blank" rel="noreferrer" className="text-[15px] text-accent hover:underline">
            View on website ↗
          </a>
        ) : null}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Details */}
        <section className={`${card} space-y-5 p-6`} aria-labelledby="details-h">
          <h2 id="details-h" className="text-[17px] font-semibold">
            Details
          </h2>
          <div>
            <label htmlFor="name" className={label}>
              Project name <span className="text-brick">*</span>
            </label>
            <input id="name" className={input} value={d.name} maxLength={140} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Kothari International School" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="sector" className={label}>
                Sector <span className="text-brick">*</span>
              </label>
              <select id="sector" className={input} value={d.sector} onChange={(e) => set("sector", e.target.value)}>
                <option value="">Choose…</option>
                {sectors.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="location" className={label}>
                Location
              </label>
              <input id="location" className={input} value={d.location} maxLength={120} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Sector 50, Noida" />
            </div>
          </div>
          <div>
            <label htmlFor="area" className={label}>
              Area (sq m)
            </label>
            <input id="area" className={input} value={d.area} maxLength={60} onChange={(e) => set("area", e.target.value)} placeholder="e.g. 16,794 / 28,120" />
            <p className={hint}>Plot area / built-up area. Leave blank if not known.</p>
          </div>
          <div>
            <label htmlFor="description" className={label}>
              Description
            </label>
            <textarea
              id="description"
              className={`${input} min-h-[160px] resize-y leading-relaxed`}
              value={d.description}
              maxLength={4000}
              onChange={(e) => set("description", e.target.value)}
              placeholder="A few sentences about the brief, the site and what KDC delivered. Leave a blank line between paragraphs."
            />
            <p className={hint}>Shown on the project&rsquo;s own page.</p>
          </div>
          <label className="flex cursor-pointer items-start gap-3 rounded-[6px] border border-line p-4">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--accent)]" checked={d.featured} onChange={(e) => set("featured", e.target.checked)} />
            <span>
              <span className="block font-medium">Feature on the homepage</span>
              <span className="block text-[14px] text-ink-2">The first five featured projects (in the order of the project list) appear in Selected work.</span>
            </span>
          </label>
        </section>

        {/* Cover */}
        <section className={`${card} p-6`} aria-labelledby="cover-h">
          <h2 id="cover-h" className="text-[17px] font-semibold">
            Cover photo <span className="text-brick">*</span>
          </h2>
          <p className={hint}>Used on cards across the site and at the top of the project page. Landscape works best.</p>
          <div className="mt-4 overflow-hidden rounded-[6px] bg-paper-2">
            {d.image ? (
              <img src={d.image} alt="" className="aspect-[4/3] w-full object-cover" />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center text-[14px] text-ink-3">No cover photo yet</div>
            )}
          </div>
          <input ref={coverInput} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => upload(e.target.files, "cover")} />
          <button type="button" className={`${btnSmall} mt-4 w-full`} disabled={!!uploading} onClick={() => coverInput.current?.click()}>
            {d.image ? "Replace cover photo" : "Upload cover photo"}
          </button>
        </section>
      </div>

      {/* More photos */}
      <section className={`${card} mt-6 p-6`} aria-labelledby="more-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="more-h" className="text-[17px] font-semibold">
              More photos <span className="font-normal text-ink-3">({d.images.length})</span>
            </h2>
            <p className={hint}>Shown as a gallery on the project page. Select several files at once if you like.</p>
          </div>
          <div className="flex items-center gap-3">
            {uploading ? <span className="text-[14px] text-ink-2">{uploading}</span> : null}
            <input ref={moreInput} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => upload(e.target.files, "more")} />
            <button type="button" className={btnSmall} disabled={!!uploading} onClick={() => moreInput.current?.click()}>
              + Add photos
            </button>
          </div>
        </div>
        {d.images.length ? (
          <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {d.images.map((src, i) => (
              <li key={src} className="overflow-hidden rounded-[6px] border border-line">
                <img src={src} alt="" className="aspect-[4/3] w-full bg-paper-2 object-cover" loading="lazy" />
                <div className="flex flex-wrap items-center gap-1 p-2">
                  <button type="button" className={`${btnSmall} !h-8 !min-w-8 !px-2`} disabled={i === 0} onClick={() => moveImage(i, -1)} aria-label={`Move photo ${i + 1} earlier`}>
                    ←
                  </button>
                  <button
                    type="button"
                    className={`${btnSmall} !h-8 !min-w-8 !px-2`}
                    disabled={i === d.images.length - 1}
                    onClick={() => moveImage(i, 1)}
                    aria-label={`Move photo ${i + 1} later`}
                  >
                    →
                  </button>
                  <button type="button" className={`${btnSmall} !h-8 !px-2 text-[13px]`} onClick={() => makeCover(i)}>
                    Make cover
                  </button>
                  <button
                    type="button"
                    className={`${btnSmall} !h-8 !px-2 text-[13px] hover:!border-brick hover:!text-brick`}
                    onClick={() => set("images", d.images.filter((_, j) => j !== i))}
                    aria-label={`Remove photo ${i + 1}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </section>

      {project ? (
        <section className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-[14px] text-ink-2">Deleting removes the project from every page of the website.</p>
          <button type="button" className={btnDanger} onClick={remove} disabled={saving}>
            Delete project
          </button>
        </section>
      ) : null}

      <SaveBar
        dirty={dirty}
        saving={saving || !!uploading}
        error={error}
        message={project ? "No unsaved changes." : "Fill in the details, then save to publish."}
        onSave={save}
        onDiscard={project ? () => setD(saved) : undefined}
        saveLabel={project ? "Save changes" : "Publish project"}
      />
    </>
  );
}
