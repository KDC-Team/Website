import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { office, stages } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architecture, engineering services coordination, interiors and owner-side project management, delivered in three stages from site investigation to handover.",
};

const stageImages = [
  [office.drawings, office.cad],
  [office.presentationWide, office.meetingTrio],
  [office.meetingRoomWide, office.projectDesks],
];

const principles = [
  {
    title: "Specification, time, cost",
    body: "Every project is managed against three measures: does it meet the specification, is it on programme, and is it within budget.",
  },
  {
    title: "Coordinated before it is built",
    body: "Structure, MEP, fire, vertical transport and interiors are resolved in one set of documents before tender, not on site.",
  },
  {
    title: "Greener by default",
    body: "As members of the Indian Green Building Council, we specify materials and systems that lower a building's footprint over its life.",
  },
  {
    title: "Quality assured",
    body: "Our ISO 9001:2015 quality system governs how every drawing is checked, issued and delivered on time.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>From the first site visit <em>to the day you move in</em>.</>}
        lede="We work in three stages. Clients can take all three or bring us in for one, but most stay with us from concept to handover, so one team carries the design onto site."
        image={office.drawings2.src}
        alt={office.drawings2.alt}
      />

      {/* Stage index */}
      <nav aria-label="Stages" className="below-header sticky z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <ol className="wrap hide-scrollbar flex gap-8 overflow-x-auto py-4 text-[14px]">
          {stages.map((s) => (
            <li key={s.number} className="shrink-0">
              <a href={`#stage-${s.number}`} className="tap flex items-center gap-2 text-ink-2 transition-colors hover:text-ink">
                <span className="tabular text-accent">{s.number}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section className="wrap py-10 md:py-16">
        {stages.map((s, i) => (
          <article
            key={s.number}
            id={`stage-${s.number}`}
            className="grid gap-12 border-b border-line py-16 last:border-0 md:grid-cols-12 md:gap-8 md:py-24"
          >
            <div className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <div className="relative">
                <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2">
                  <Image src={stageImages[i][0].src} alt={stageImages[i][0].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div
                  data-reveal="mask"
                  style={{ "--delay": "200ms" } as React.CSSProperties}
                  className={`absolute -bottom-8 hidden aspect-[4/3] w-[40%] overflow-hidden rounded-[3px] border-[6px] border-paper bg-paper-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] lg:block ${
                    i % 2 ? "-left-8" : "-right-8"
                  }`}
                >
                  <Image src={stageImages[i][1].src} alt={stageImages[i][1].alt} fill sizes="20vw" className="object-cover" />
                </div>
              </div>
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
              <p className="tabular font-serif text-[5.5rem] leading-none text-accent" data-reveal>
                {s.number}
              </p>
              <h2 className="mt-6 font-serif display-sm" data-reveal>
                {s.title}
              </h2>
              <p className="mt-5 text-ink-2" data-reveal>
                {s.summary}
              </p>
              <h3 className="mt-10 text-[15px] font-medium text-ink-2">Scope</h3>
              <ul className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {s.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 border-b border-line py-3 text-[15px]">
                    <span aria-hidden className="h-1 w-1 shrink-0 translate-y-[-3px] rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-night py-24 text-on-night md:py-32">
        <div className="wrap">
          <SectionHead tone="night" eyebrow="Principles" title={<>How we hold a project <em>together</em>.</>} />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[3px] bg-line-night sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <div key={p.title} className="bg-night p-7 md:p-8" data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>
                <p className="tabular text-[13px] text-on-night-2">0{i + 1}</p>
                <h3 className="mt-10 font-serif text-[1.75rem] leading-tight">{p.title}</h3>
                <p className="mt-3 text-[15px] text-on-night-2">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        image={office.designReview.src}
        alt={office.designReview.alt}
        title={<>Bring us in at <em>any stage</em>.</>}
        body="Whether you need a master plan, a coordinated tender set or an owner's team on site, start with a conversation."
        secondary={{ href: "/work", label: "See the work" }}
      />
    </>
  );
}
