import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery, type GalleryItem } from "@/components/gallery";
import { CtaBand, PageHero, ProjectCard, TextLink } from "@/components/ui";
import { office, register, sectorBySlug } from "@/content/site";
import type { SectorSlug } from "@/content/types";
import { getProjects } from "@/lib/content";

type Params = { sector: string; slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return (await getProjects()).map((p) => ({ sector: p.sector, slug: p.slug }));
}

async function find({ sector, slug }: Params) {
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug && p.sector === sector);
  return { project, projects };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { project } = await find(await params);
  if (!project) return {};
  const sector = sectorBySlug[project.sector];
  const summary = project.description?.split("\n")[0] ?? `${sector.name} project by Kachroo Design Consultants.`;
  return {
    title: project.name,
    description: `${project.name}${project.location ? `, ${project.location}` : ""}. ${summary}`.slice(0, 300),
    openGraph: { images: [{ url: project.image }] },
  };
}

function formatArea(a: string) {
  return /sq/i.test(a) ? a : `${a} sq m`;
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { project, projects } = await find(await params);
  if (!project) notFound();
  const sector = sectorBySlug[project.sector as SectorSlug];

  const alt = `${project.name}${project.location ? `, ${project.location}` : ""}`;
  const photos: GalleryItem[] = (project.images ?? []).map((src, i) => ({ src, alt: `${alt}, photograph ${i + 2}` }));
  const related = projects.filter((p) => p.sector === project.sector && p.id !== project.id).slice(0, 3);
  const facts = [
    { label: "Sector", value: sector.name, href: `/work/${sector.slug}` },
    project.location ? { label: "Location", value: project.location } : null,
    project.area ? { label: "Plot / built-up area", value: formatArea(project.area) } : null,
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero
        title={project.name}
        lede={project.location ? `${sector.name} · ${project.location}` : sector.name}
        image={project.image}
        alt={alt}
      >
        <nav aria-label="Breadcrumb" className="mt-10 text-[14px] text-white/70">
          <Link href="/work" className="tap underline decoration-white/30 underline-offset-4 hover:text-white">
            All work
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/work/${sector.slug}`} className="tap underline decoration-white/30 underline-offset-4 hover:text-white">
            {sector.name}
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>
      </PageHero>

      <section className="wrap py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <dl className="md:col-span-4">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line py-4" data-reveal>
                <dt className="text-[14px] text-ink-3">{f.label}</dt>
                <dd className="mt-1 text-lg font-medium">
                  {f.href ? (
                    <Link href={f.href} className="underline decoration-line underline-offset-4 hover:decoration-ink">
                      {f.value}
                    </Link>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="md:col-span-7 md:col-start-6">
            {project.description ? (
              <div className="space-y-6" data-reveal>
                {project.description.split(/\n{2,}/).map((para, i) =>
                  i === 0 ? (
                    <p key={i} className="font-serif display-sm">
                      {para}
                    </p>
                  ) : (
                    <p key={i} className="max-w-[62ch] text-lg leading-relaxed text-ink-2">
                      {para}
                    </p>
                  ),
                )}
              </div>
            ) : (
              <p className="font-serif display-sm" data-reveal>
                One of {register[sector.slug].length} {sector.name.toLowerCase()} commissions in the KDC project register.
              </p>
            )}
            <div className="mt-10" data-reveal>
              <TextLink href={`/work/${sector.slug}`}>All {sector.name.toLowerCase()} projects</TextLink>
            </div>
          </div>
        </div>
      </section>

      {photos.length ? (
        <section className="wrap pb-24 md:pb-32">
          <div className="mb-10 flex items-end justify-between border-b border-line pb-5">
            <h2 className="font-serif display-sm">Photographs</h2>
            <span className="tabular text-[14px] text-ink-3">{photos.length}</span>
          </div>
          <Gallery items={photos} />
        </section>
      ) : null}

      {related.length ? (
        <section className="border-t border-line bg-surface py-20 md:py-28">
          <div className="wrap">
            <div className="flex items-end justify-between border-b border-line pb-5">
              <h2 className="font-serif display-sm">More {sector.name.toLowerCase()} work</h2>
              <TextLink href={`/work/${sector.slug}`}>View all</TextLink>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.id} data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>
                  <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand
        image={office.drawings2.src}
        alt={office.drawings2.alt}
        title={<>Planning something <em>similar</em>?</>}
        body="Share the site and the brief and we will walk you through how we would approach it."
        secondary={{ href: "/work", label: "See more work" }}
      />
    </>
  );
}
