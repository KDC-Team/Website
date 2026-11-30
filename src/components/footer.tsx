import Link from "next/link";
import { KdcMark } from "@/components/kdc-mark";
import { ArrowUpRight } from "@/components/ui";
import { company, nav, sectors } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-on-night">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 border-b border-line-night pb-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href={`mailto:${company.email}`}
              className="group inline-flex items-center gap-4 font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-2 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {company.email}
              </span>
              <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-lg text-on-night-2">
              {company.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="tap tabular transition-colors hover:text-on-night">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-7 md:col-start-7">
            <div>
              <p className="eyebrow no-rule text-on-night-2">Explore</p>
              <ul className="mt-5 space-y-2.5">
                {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="tap text-on-night/85 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow no-rule text-on-night-2">Sectors</p>
              <ul className="mt-5 space-y-2.5">
                {sectors.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/work/${s.slug}`} className="tap text-on-night/85 transition-colors hover:text-white">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              {company.offices.map((o) => (
                <div key={o.label}>
                  <p className="eyebrow no-rule text-on-night-2">{o.label}</p>
                  <address className="mt-4 text-[15px] not-italic leading-relaxed text-on-night/85">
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
                    className="tap mt-2 inline-flex items-center gap-1.5 text-[14px] text-on-night-2 transition-colors hover:text-white"
                  >
                    Directions <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 pt-12 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <KdcMark mono className="h-12 w-20 md:h-14 md:w-24" />
            <div className="leading-tight">
              <p className="font-semibold tracking-[0.04em]">KACHROO</p>
              <p className="text-[14px] text-on-night-2">Design Consultants (P) Ltd.</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-[13px] text-on-night-2 md:items-end">
            <p>Architecture · Interiors · Project Management · ISO 9001:2015</p>
            <p>
              © {year} {company.legalName} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
