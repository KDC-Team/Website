import type { Metadata } from "next";
import Link from "next/link";
import { sectors } from "@/content/site";
import { loadProjects } from "@/lib/content";
import { btnPrimary } from "../../ui";
import { ProjectList } from "./project-list";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const [projects, sp] = await Promise.all([loadProjects(), searchParams]);
  const notice = sp.saved ? "Project saved. The website is updated." : sp.deleted ? "Project deleted." : null;
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-serif text-[2.6rem] leading-tight">Projects</h1>
          <p className="mt-2 max-w-[62ch] text-ink-2">
            Shown on the{" "}
            <a href="/work" target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">
              Work page
            </a>{" "}
            in this order, and on each sector page. The first five marked &ldquo;Homepage&rdquo; fill Selected work on the homepage.
          </p>
        </div>
        <Link href="/admin/projects/new" className={btnPrimary}>
          + Add project
        </Link>
      </div>
      {notice ? (
        <p role="status" className="mt-6 rounded-[6px] bg-kdc-green/15 px-4 py-3 text-[15px] text-ink">
          {notice}
        </p>
      ) : null}
      <ProjectList projects={projects} sectors={sectors.map((s) => ({ slug: s.slug, name: s.name }))} />
    </>
  );
}
