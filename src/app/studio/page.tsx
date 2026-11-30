import type { Metadata } from "next";
import Image from "next/image";
import { Gallery, type GalleryItem } from "@/components/gallery";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { consultants, leadership, office, principal, stats, teams } from "@/content/site";
import { getGallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Kachroo Design Consultants is led by Principal Architect Vijay Kachroo, with an in-house team of architects and project managers working from a purpose-built studio in Noida.",
};

const spaces = [
  {
    name: "The drawing floor",
    body: "An open studio of architects and draughtspeople, planted between the desks, where every working drawing is produced.",
    image: office.studioFloorWide,
  },
  {
    name: "The boardroom",
    body: "Lined with framed photographs of finished buildings. Client presentations and internal design reviews happen here.",
    image: office.boardroomWide,
  },
  {
    name: "The library room",
    body: "Reference books, a wall screen for CAD reviews and a long timber table for marking up sets before issue.",
    image: office.library,
  },
  {
    name: "Terrace and courtyard",
    body: "A glass-roofed terrace and a planted courtyard pavilion for lunch, informal catch-ups and quiet work.",
    image: office.courtyardGarden,
  },
  {
    name: "Reception and lounge",
    body: "Clients are welcomed beneath the brick KDC wall and the client wall, then settle into a lounge of timber and cane.",
    image: office.receptionLounge,
  },
  {
    name: "The café",
    body: "Green tables under the brick wall, where the whole studio stops for chai and the conversation carries on.",
    image: office.cafe,
  },
];


export default async function StudioPage() {
  const gallery: GalleryItem[] = await getGallery();
  return (
    <>
      <PageHero
        eyebrow="Studio"
        title={<>A practice built on <em>repeat clients</em>.</>}
        lede="KDC began as Archivision, Vijay Kachroo's studio, and grew into Kachroo Design Consultants: a team of architects, engineers and project managers in Noida."
        image={office.boardroomWide.src}
        alt={office.boardroomWide.alt}
      />

      {/* Story + stats */}
      <section className="wrap py-24 md:py-32">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="font-serif display-sm" data-reveal>
              Much of our work comes from clients we have built for before. A school returns for its next block; a
              manufacturer returns for the next plant. That trust is earned in the drawings, and kept on site.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 self-end md:col-span-4 md:col-start-9">
            {stats.map((s, i) => (
              <div key={s.label} className="border-t border-ink pt-4" data-reveal style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="tabular font-serif text-5xl leading-none">{s.value}</dd>
                <dd className="mt-2 text-[14px] text-ink-2">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Principal */}
      <section className="border-y border-line bg-surface py-24 md:py-32">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="relative aspect-[482/356] overflow-hidden rounded-[3px] bg-paper-2" data-reveal="mask">
              <Image src={principal.photo!} alt={`Portrait of ${principal.name}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="relative mt-4 hidden aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2 md:block" data-reveal="mask" style={{ "--delay": "150ms" } as React.CSSProperties}>
              <Image src={office.logoBrick.src} alt={office.logoBrick.alt} fill sizes="33vw" className="object-cover" />
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <h2 className="font-serif display-md">{principal.name}</h2>
            <p className="mt-2 text-ink-2">{principal.role}</p>
            <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-ink-2">{principal.bio}</p>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {principal.credentials!.map((c) => (
                <li key={c} className="flex gap-3 border-t border-line py-3.5 text-[15px]">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="wrap py-24 md:py-32">
        <SectionHead eyebrow="Leadership" title={<>Over a <em>century</em> of combined experience.</>}>
          <p>Directors and studio heads who have run design, engineering and administration at KDC for decades.</p>
        </SectionHead>
        <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((p, i) => (
            <li key={p.name} data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2">
                <Image
                  src={p.photo!}
                  alt={`Portrait of ${p.name}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <h3 className="mt-5 text-lg font-medium">{p.name}</h3>
              <p className="mt-0.5 text-[14px] text-accent">{p.role}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The spaces */}
      <section className="bg-night py-24 text-on-night md:py-32">
        <div className="wrap">
          <SectionHead tone="night" eyebrow="The studio" title={<>A building designed for <em>the way we work</em>.</>}>
            <p>Our own studio at B-74, Sector 64 is the project we live with every day: brick, timber, daylight and planting.</p>
          </SectionHead>
          <ul className="mt-16 grid gap-6 md:grid-cols-2">
            {spaces.map((s, i) => (
              <li key={s.name} data-reveal style={{ "--delay": `${(i % 2) * 100}ms` } as React.CSSProperties} className="group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-night-2">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
                  <h3 className="font-serif text-[1.9rem] leading-tight">{s.name}</h3>
                  <p className="text-[15px] text-on-night-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="wrap py-24 md:py-32">
        <SectionHead eyebrow="Life at KDC" title={<>A day in <em>the studio</em>.</>}>
          <p>Select any photograph to view it full screen. Use the arrow keys to move between them.</p>
        </SectionHead>
        <div className="mt-14">
          <Gallery items={gallery} />
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line bg-surface py-24 md:py-32">
        <div className="wrap mb-20 md:mb-24">
          <div data-reveal="mask" className="relative aspect-[3/2] overflow-hidden rounded-[3px] bg-paper-2 md:aspect-[2/1]">
            <Image src={office.teamPhoto.src} alt={office.teamPhoto.alt} fill sizes="(min-width: 1480px) 1352px, 100vw" className="object-cover object-[50%_65%]" />
          </div>
        </div>
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-serif display-sm">The people who draw, coordinate and supervise every KDC building.</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 md:col-span-7 md:col-start-6">
            {teams.map((t) => (
              <div key={t.name} data-reveal>
                <h3 className="flex items-baseline justify-between border-b border-ink pb-3 text-[15px] font-semibold">
                  {t.name}
                  <span className="tabular text-[13px] font-normal text-ink-3">{t.members.length}</span>
                </h3>
                <ul className="mt-4 space-y-2 text-ink-2">
                  {t.members.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap mt-24 grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="font-serif display-sm">Specialist consultants we have worked alongside for years.</h2>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            {consultants.map((c) => (
              <div key={c.name} className="rounded-[3px] border border-line bg-paper p-5" data-reveal>
                <dt className="eyebrow no-rule text-ink-3">{c.discipline}</dt>
                <dd className="mt-3 font-medium">{c.name}</dd>
                {c.lead ? <dd className="text-[15px] text-ink-2">{c.lead}</dd> : null}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-accent py-20 text-white md:py-24">
        <div className="wrap grid gap-6 md:grid-cols-12 md:items-center">
          <p className="font-serif display-sm md:col-span-12">
            ISO 9001:2015 certified. Our quality management system covers how every drawing is checked, issued and delivered on time.
          </p>
        </div>
      </section>

      <CtaBand
        image={office.terrace.src}
        alt={office.terrace.alt}
        title={<>Want a seat <em>at the table</em>?</>}
        body="We are always glad to hear from architects, interior designers and project engineers who care about how buildings get made."
        primary={{ href: "/careers", label: "Careers at KDC" }}
        secondary={{ href: "/contact", label: "Contact the studio" }}
      />
    </>
  );
}
