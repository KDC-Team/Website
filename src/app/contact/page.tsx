import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, PageHero } from "@/components/ui";
import { company, office } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Kachroo Design Consultants: studio at B-74, Sector 64, Noida. ${company.phones[0].label} · ${company.email}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Tell us about <em>your project</em>.</>}
        lede="Share the site, the brief and the timeline. We'll come back to you to arrange a first conversation at our studio or yours."
        image={office.reception.src}
        alt={office.reception.alt}
        position="center 45%"
      />

      <section className="wrap py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <div className="rounded-[4px] border border-line bg-surface p-6 sm:p-10">
              <h2 className="font-serif display-sm">Project enquiry</h2>
              <p className="mt-2 text-[15px] text-ink-2">Fields marked optional can be left blank.</p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>

          <aside className="space-y-10 md:col-span-4 md:col-start-9">
            <div>
              <a
                href={`mailto:${company.email}`}
                className="block font-serif text-[2rem] leading-tight underline decoration-line underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                {company.email}
              </a>
              <ul className="mt-3 space-y-1">
                {company.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="tap tabular text-lg transition-colors hover:text-accent">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {company.offices.map((o, i) => (
              <div key={o.label} className="border-t border-line pt-8">
                <p className="font-medium">{o.label}</p>
                {i === 0 ? (
                  <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2">
                    <Image src={office.buildingStreet.src} alt={office.buildingStreet.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-[center_40%]" />
                  </div>
                ) : null}
                <address className="mt-5 not-italic leading-relaxed">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href={o.map}
                  target="_blank"
                  rel="noreferrer"
                  className="tap mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent hover:underline"
                >
                  Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
