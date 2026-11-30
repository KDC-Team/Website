"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SectorSelect, type SectorOption } from "@/components/sector-select";
import { Arrow, ProjectCard } from "@/components/ui";
import type { Project } from "@/content/types";

/** Pictured projects on the Work page, filtered by the shared sector selector. */
export function WorkGrid({ projects, options }: { projects: Project[]; options: SectorOption[] }) {
  const params = useSearchParams();
  const requested = params.get("sector") ?? "";
  const current = options.find((o) => o.value === requested) ?? options[0];
  const shown = current.value ? projects.filter((p) => p.sector === current.value) : projects;

  // The selector counts every project in the register; only some are photographed.
  const registerHref = current.value ? `/work/${current.value}#register` : "#register";

  return (
    <>
      <SectorSelect options={options} value={current.value} count={current.count} replace />

      <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14px] text-ink-3" aria-live="polite">
        <span className="tabular">
          {shown.length ? `${shown.length} pictured below` : "No photographs of these projects yet"}
        </span>
        <span aria-hidden>·</span>
        <Link
          href={registerHref}
          className="group inline-flex items-center gap-1.5 text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
        >
          {current.value ? `All ${current.count} in the register` : "Full register by sector"}
          <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </p>

      {shown.length ? (
        <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.id} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
              <ProjectCard
                project={p}
                priority={i < 3}
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
