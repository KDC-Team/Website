import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CtaBand, PageHero, ProjectCard, RegisterTable } from "@/components/ui";
import { SectorSelect } from "@/components/sector-select";
import { office, register, sectorBySlug, sectorOptions, sectors } from "@/content/site";
import { getProjects } from "@/lib/content";
import type { SectorSlug } from "@/content/types";

type Params = { sector: string };

export function generateStaticParams(): Params[] {
  return sectors.map((s) => ({ sector: s.slug }));
}


export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sector } = await params;
  const s = sectorBySlug[sector as SectorSlug];
  if (!s) return {};
  return {
    title: `${s.name} projects`,
    description: `${s.summary} ${register[s.slug].length} ${s.name.toLowerCase()} projects by Kachroo Design Consultants.`,
  };
}

export default async function SectorPage({ params }: { params: Promise<Params> }) {
  const { sector } = await params;
  const s = sectorBySlug[sector as SectorSlug];
  if (!s) notFound();

  const entries = register[s.slug];
  const pictured = (await getProjects()).filter((p) => p.sector === s.slug);
  const idx = sectors.findIndex((x) => x.slug === s.slug);
  const next = sectors[(idx + 1) % sectors.length];

  return (
    <>
      <PageHero
        eyebrow={`Work / ${s.name}`}
        title={s.name}
        lede={
          <>
            {s.summary}
            <span className="tabular mt-3 block text-[15px] text-white/60">{entries.length} projects in the register</span>
          </>
        }
        image={s.cover}
        alt=""
      >
        <nav aria-label="Breadcrumb" className="mt-10 text-[14px] text-white/70">
          <Link href="/work" className="tap underline decoration-white/30 underline-offset-4 hover:text-white">
            All work
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">{s.name}</span>
        </nav>
      </PageHero>

      <div className="wrap">
        <SectorSelect
          value={s.slug}
          count={entries.length}
          options={sectorOptions((slug) => (slug ? `/work/${slug}` : "/work"))}
        />

        {pictured.length > 0 ? (
          <section className="pt-16 md:pt-20">
            <div className="flex items-end justify-between border-b border-line pb-5">
              <h2 className="font-serif display-sm">Pictured projects</h2>
              <span className="tabular text-[14px] text-ink-3">{pictured.length}</span>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {pictured.map((p, i) => (
                <li key={p.slug} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
                  <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="register" className="py-20 md:py-28">
          <div className="mb-8 flex items-end justify-between border-b border-line pb-5">
            <h2 className="font-serif display-sm">Register</h2>
            <span className="tabular text-[14px] text-ink-3">{entries.length} projects</span>
          </div>
          <RegisterTable entries={entries} />
        </section>
      </div>

      <section className="border-t border-line bg-surface">
        <Link href={`/work/${next.slug}`} className="wrap group flex items-center justify-between gap-6 py-14 md:py-20">
          <span>
            <span className="block text-[15px] text-ink-2">Next sector</span>
            <span className="mt-4 block font-serif display-md transition-colors group-hover:text-accent">{next.name}</span>
          </span>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper md:h-20 md:w-20">
            <Arrow className="h-5 w-5" />
          </span>
        </Link>
      </section>

      <CtaBand
        image={office.drawings2.src}
        alt={office.drawings2.alt}
        title={<>Planning a {s.name.toLowerCase()} project?</>}
        body="Share the site and the brief and we will walk you through how we would approach it."
      />
    </>
  );
}
