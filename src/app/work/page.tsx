import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { WorkGrid } from "@/components/work-grid";
import { Arrow, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { office, register, registerCount, sectorOptions, sectors } from "@/content/site";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected projects and the full register of ${registerCount}+ buildings by Kachroo Design Consultants across institutional, industrial, corporate, interiors and residential sectors.`,
};

export default async function WorkPage() {
  const projects = await getProjects();
  const rounded = Math.floor(registerCount / 10) * 10;
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={<>Two decades of buildings, <em>across India</em>.</>}
        lede={`A selection of pictured projects, followed by the full register of more than ${rounded} commissions by sector.`}
        image={office.wallOfWork.src}
        alt={office.wallOfWork.alt}
      />

      <section className="wrap pb-24 pt-10 md:pb-32">
        <Suspense>
          <WorkGrid projects={projects} options={sectorOptions((slug) => (slug ? `/work?sector=${slug}` : "/work"))} />
        </Suspense>
      </section>

      <section id="register" className="border-t border-line bg-surface py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow="Project register" title={<>The complete record, <em>by sector</em>.</>}>
            <p>Every commission with its location and, where recorded, plot and built-up area.</p>
          </SectionHead>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s, i) => (
              <li key={s.slug} data-reveal style={{ "--delay": `${(i % 4) * 70}ms` } as React.CSSProperties}>
                <Link
                  href={`/work/${s.slug}`}
                  className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[3px] bg-night p-6 text-white"
                >
                  <Image
                    src={s.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="grade object-cover opacity-45 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-65"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden />
                  <span className="tabular relative font-serif text-6xl leading-none">{register[s.slug].length}</span>
                  <span className="relative flex items-end justify-between gap-4">
                    <span>
                      <span className="block text-lg font-medium">{s.name}</span>
                      <span className="mt-1 block text-[14px] text-white/75">{s.summary}</span>
                    </span>
                    <Arrow className="mb-1 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        image={office.boardroomWide.src}
        alt={office.boardroomWide.alt}
        title={<>Your project could be <em>next on the wall</em>.</>}
        body="From a single factory shed to a full university campus, we would like to hear what you are planning."
      />
    </>
  );
}
