import type { Metadata } from "next";
import Image from "next/image";
import { Gallery, type GalleryItem } from "@/components/gallery";
import { Button, PageHero, SectionHead } from "@/components/ui";
import { company, office } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work with Kachroo Design Consultants in Noida: architecture, interiors and project management across schools, factories, offices and homes.",
};

const reasons = [
  {
    title: "Real buildings, every sector",
    body: "Schools, colleges, hospitals, factories, offices and homes. You will see more building types in a few years here than most architects see in a decade.",
  },
  {
    title: "Learn from people who've built",
    body: "Our directors and studio heads bring between 25 and 40 years of practice each, and they still sit at the review table.",
  },
  {
    title: "Drawing to handover",
    body: "Architects and project managers work side by side, so you follow your drawings onto site and see what they become.",
  },
  {
    title: "A studio worth coming to",
    body: "Daylight, planting, a library room, a terrace and a courtyard. We designed our workplace with as much care as our clients'.",
  },
];

const disciplines = [
  { name: "Architecture", detail: "Concept design, working drawings and coordination" },
  { name: "Interior design", detail: "Workplace, institutional and residential interiors" },
  { name: "Project management", detail: "Site supervision, contracts, quality and cost control" },
  { name: "Accounts & administration", detail: "Keeping the practice and its projects running" },
];

const gallery: GalleryItem[] = [
  { ...office.cafe, caption: "Chai in the café", span: "wide" },
  { ...office.puja, caption: "Celebrating together" },
  { ...office.terrace3, caption: "Terrace catch-up" },
  { ...office.pujaPrayer, caption: "The studio puja" },
  { ...office.courtyard, caption: "The courtyard lounge", span: "wide" },
  { ...office.presentationWide, caption: "Design review" },
];

const subject = encodeURIComponent("Application: [role] — [your name]");
const applyHref = `mailto:${company.email}?subject=${subject}`;

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Draw it here. <em>See it built.</em></>}
        lede="We're a close team of architects, designers and project managers. If you want your drawings to become real buildings, we'd like to meet you."
        image={office.lounge.src}
        alt={office.lounge.alt}
      >
        <div className="rise mt-10" style={{ animationDelay: "260ms" }}>
          <Button href="#apply" tone="light">
            How to apply
          </Button>
        </div>
      </PageHero>

      <section className="wrap py-24 md:py-32">
        <SectionHead eyebrow="Why KDC" title={<>A practice where you <em>grow with the work</em>.</>} />
        <div className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {reasons.map((r, i) => (
            <div key={r.title} className="grid grid-cols-[3rem_1fr] border-t border-ink pt-6" data-reveal style={{ "--delay": `${(i % 2) * 90}ms` } as React.CSSProperties}>
              <span className="tabular text-[13px] text-ink-3">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-[1.9rem] leading-tight">{r.title}</h3>
                <p className="mt-3 text-ink-2">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-night text-on-night">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[360px] md:min-h-[640px]">
            <Image src={office.teamEntrance.src} alt={office.teamEntrance.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[40%_center]" />
          </div>
          <div className="flex items-center px-5 py-20 md:px-16 lg:px-24">
            <div className="max-w-lg">
              <h2 className="font-serif display-md">Who we look for</h2>
              <ul className="mt-10">
                {disciplines.map((d) => (
                  <li key={d.name} className="border-t border-line-night py-5 last:border-b">
                    <p className="text-lg font-medium">{d.name}</p>
                    <p className="mt-1 text-[15px] text-on-night-2">{d.detail}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[15px] text-on-night-2">
                We welcome both experienced professionals and graduates, as well as internship enquiries from schools of architecture.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-24 md:py-32">
        <SectionHead eyebrow="Life at KDC" title={<>Where you&rsquo;ll <em>spend your days</em>.</>} />
        <div className="mt-14">
          <Gallery items={gallery} />
        </div>
      </section>

      <section id="apply" className="border-t border-line bg-surface py-24 md:py-32">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <h2 className="font-serif display-md">
              Send us your CV and <em>a few pages</em> of your best work.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <ol className="space-y-6">
              {[
                ["Your CV", "Education, experience and the software you work in."],
                ["A short portfolio", "A PDF or a link. Quality over quantity: show us drawings, not just renders."],
                ["The role you're after", "Put the role and your name in the subject line so it reaches the right person."],
              ].map(([t, b], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-[13px] font-semibold text-accent">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-medium">{t}</span>
                    <span className="block text-[15px] text-ink-2">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href={applyHref}>Email your application</Button>
              <span className="text-[15px] text-ink-2">{company.email}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
