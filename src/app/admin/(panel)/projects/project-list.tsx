"use client";
/* eslint-disable @next/next/no-img-element -- admin thumbnails, no optimisation needed */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import type { Project } from "@/content/types";
import { deleteProjectAction, moveProjectAction } from "../../actions";
import { btnSmall, card, input } from "../../ui";

export function ProjectList({ projects, sectors }: { projects: Project[]; sectors: { slug: string; name: string }[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("");
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const sectorName = Object.fromEntries(sectors.map((s) => [s.slug, s.name]));

  const homepage = useMemo(() => new Set(projects.filter((p) => p.featured).slice(0, 5).map((p) => p.id)), [projects]);
  const filtered = projects.filter(
    (p) =>
      (!sector || p.sector === sector) &&
      (!query || `${p.name} ${p.location ?? ""}`.toLowerCase().includes(query.trim().toLowerCase())),
  );
  const filtering = Boolean(query || sector);

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) =>
    startTransition(async () => {
      setError(null);
      const res = await fn();
      if (!res.ok) setError(res.error ?? "Something went wrong.");
      router.refresh();
    });

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search by name or location"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`${input} max-w-xs`}
          aria-label="Search projects"
        />
        <select value={sector} onChange={(e) => setSector(e.target.value)} className={`${input} max-w-[220px]`} aria-label="Filter by sector">
          <option value="">All sectors</option>
          {sectors.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <span className="tabular self-center text-[14px] text-ink-3">
          {filtered.length} of {projects.length}
        </span>
      </div>
      {filtering ? <p className="mt-3 text-[13px] text-ink-3">Clear the search and filter to change the order.</p> : null}
      {error ? (
        <p role="alert" className="mt-4 rounded-[6px] bg-brick/10 px-4 py-3 text-[14px] text-brick">
          {error}
        </p>
      ) : null}

      <ul className={`${card} mt-6 divide-y divide-line ${pending ? "opacity-70" : ""}`} aria-busy={pending}>
        {filtered.map((p) => {
          const i = projects.indexOf(p);
          return (
            <li key={p.id} className="flex items-center gap-4 p-3 sm:p-4">
              <img src={p.image} alt="" className="h-14 w-20 shrink-0 rounded-[4px] bg-paper-2 object-cover sm:h-16 sm:w-24" loading="lazy" />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/projects/${p.id}`} className="block truncate font-medium hover:text-accent">
                  {p.name}
                </Link>
                <p className="truncate text-[14px] text-ink-2">
                  {sectorName[p.sector]}
                  {p.location ? ` · ${p.location}` : ""}
                  {p.images?.length ? ` · ${p.images.length + 1} photos` : ""}
                </p>
              </div>
              {homepage.has(p.id) ? (
                <span className="hidden shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-[12px] font-medium text-accent sm:inline">Homepage</span>
              ) : p.featured ? (
                <span className="hidden shrink-0 rounded-full bg-paper-2 px-2.5 py-0.5 text-[12px] text-ink-3 sm:inline" title="Only the first five featured projects appear">
                  Featured
                </span>
              ) : null}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  className={`${btnSmall} hidden sm:inline-flex`}
                  disabled={filtering || pending || i === 0}
                  onClick={() => run(() => moveProjectAction(p.id, -1))}
                  aria-label={`Move ${p.name} up`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className={`${btnSmall} hidden sm:inline-flex`}
                  disabled={filtering || pending || i === projects.length - 1}
                  onClick={() => run(() => moveProjectAction(p.id, 1))}
                  aria-label={`Move ${p.name} down`}
                >
                  ↓
                </button>
                <Link href={`/admin/projects/${p.id}`} className={btnSmall}>
                  Edit
                </Link>
                <button
                  type="button"
                  className={`${btnSmall} hover:!border-brick hover:!text-brick`}
                  disabled={pending}
                  onClick={() => {
                    if (confirm(`Delete “${p.name}”? It will be removed from the website, along with any photos uploaded for it.`))
                      run(() => deleteProjectAction(p.id));
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
        {filtered.length === 0 ? <li className="p-8 text-center text-ink-2">No projects match.</li> : null}
      </ul>
    </>
  );
}
