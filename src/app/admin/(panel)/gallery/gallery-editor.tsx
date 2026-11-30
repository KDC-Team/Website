"use client";
/* eslint-disable @next/next/no-img-element -- admin thumbnails, no optimisation needed */

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { GalleryImage, GallerySpan } from "@/content/types";
import { saveGalleryAction } from "../../actions";
import { uploadPhotos } from "../../upload";
import { btnPrimary, btnSmall, card, input } from "../../ui";
import { SaveBar, useUnsavedWarning } from "../save-bar";

const sizes: { value: "" | GallerySpan; label: string }[] = [
  { value: "", label: "Standard" },
  { value: "wide", label: "Wide (2 columns)" },
  { value: "tall", label: "Tall (2 rows)" },
  { value: "big", label: "Large (2 × 2)" },
];

export function GalleryEditor({ initial }: { initial: GalleryImage[] }) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);
  const [items, setItems] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const dirty = JSON.stringify(items) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  const update = (id: string, patch: Partial<GalleryImage>) =>
    setItems((list) => list.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const move = (i: number, d: number) =>
    setItems((list) => {
      const next = [...list];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return next;
    });
  const remove = (id: string) => setItems((list) => list.filter((it) => it.id !== id));

  async function addFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    setUploading(`Uploading 0 of ${files.length}…`);
    const { urls, errors } = await uploadPhotos([...files], (d, t) => setUploading(`Uploading ${d} of ${t}…`));
    setUploading(null);
    if (fileInput.current) fileInput.current.value = "";
    // New photos go first so they're easy to caption.
    setItems((list) => [...urls.map((src) => ({ id: crypto.randomUUID(), src, alt: "", caption: "" })), ...list]);
    if (errors.length) setError(errors.join(" "));
    else setMessage(null);
  }

  async function save() {
    setSaving(true);
    setError(null);
    const res = await saveGalleryAction(items);
    setSaving(false);
    if (!res.ok) return setError(res.error);
    setSaved(items);
    setMessage("Saved. The Studio page is updated.");
    router.refresh();
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-serif text-[2.6rem] leading-tight">Gallery</h1>
          <p className="mt-2 max-w-[62ch] text-ink-2">
            These photos appear under &ldquo;Life at KDC&rdquo; on the{" "}
            <a href="/studio" target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">
              Studio page
            </a>
            , in this order. The caption shows when visitors hover over a photo.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {uploading ? <span className="text-[14px] text-ink-2">{uploading}</span> : null}
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
            onChange={(e) => addFiles(e.target.files)}
          />
          <button type="button" className={btnPrimary} disabled={!!uploading} onClick={() => fileInput.current?.click()}>
            + Add photos
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <p className={`${card} mt-10 p-10 text-center text-ink-2`}>No photos yet. Use &ldquo;Add photos&rdquo; to upload some.</p>
      ) : (
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.id} className={`${card} flex flex-col overflow-hidden`}>
              <div className="relative bg-paper-2">
                <img src={it.src} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
                <span className="tabular absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-0.5 text-[13px] font-medium">
                  {i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <label className="mb-1 block text-[13px] font-medium" htmlFor={`cap-${it.id}`}>
                    Caption
                  </label>
                  <input
                    id={`cap-${it.id}`}
                    className={input}
                    value={it.caption ?? ""}
                    maxLength={120}
                    placeholder="e.g. Design review in the boardroom"
                    onChange={(e) => update(it.id, { caption: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[13px] font-medium" htmlFor={`alt-${it.id}`}>
                    Description <span className="font-normal text-ink-3">(for screen readers and search engines)</span>
                  </label>
                  <textarea
                    id={`alt-${it.id}`}
                    className={`${input} min-h-[64px] resize-y`}
                    value={it.alt}
                    maxLength={240}
                    placeholder="Describe what's in the photo"
                    onChange={(e) => update(it.id, { alt: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[13px] font-medium" htmlFor={`size-${it.id}`}>
                    Size in the grid
                  </label>
                  <select
                    id={`size-${it.id}`}
                    className={input}
                    value={it.span ?? ""}
                    onChange={(e) => update(it.id, { span: (e.target.value || undefined) as GallerySpan | undefined })}
                  >
                    {sizes.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-auto flex items-center gap-2 pt-1">
                  <button type="button" className={btnSmall} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move photo ${i + 1} earlier`}>
                    ↑
                  </button>
                  <button
                    type="button"
                    className={btnSmall}
                    disabled={i === items.length - 1}
                    onClick={() => move(i, 1)}
                    aria-label={`Move photo ${i + 1} later`}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className={`${btnSmall} ml-auto hover:!border-brick hover:!text-brick`}
                    onClick={() => remove(it.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      <SaveBar
        dirty={dirty}
        saving={saving}
        error={error}
        message={message ?? `${items.length} photos in the gallery.`}
        onSave={save}
        onDiscard={() => {
          setItems(saved);
          setError(null);
        }}
      />
    </>
  );
}
