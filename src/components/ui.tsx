import Image from "next/image";
import Link from "next/link";
import { sectorBySlug } from "@/content/site";
import type { Project, RegisterEntry } from "@/content/types";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`h-4 w-4 ${className}`}>
      <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`h-4 w-4 ${className}`}>
      <path d="M6 14 14 6m0 0H7m7 0v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

type ButtonTone = "solid" | "outline" | "light" | "outline-light";

const buttonTones: Record<ButtonTone, string> = {
  solid: "bg-ink text-paper hover:bg-accent",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-white",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white hover:text-ink",
};

/** Pill button. Pass an external `href` (mailto:, tel:, https:) and it renders a plain anchor. */
export function Button({
  href,
  children,
  tone = "solid",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: ButtonTone;
  className?: string;
}) {
  const cls = `group inline-flex h-12 items-center gap-3 rounded-full px-6 text-[15px] font-medium transition-colors duration-300 ${buttonTones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      <span className="relative -mr-1 flex h-6 w-6 items-center justify-center overflow-hidden">
        <Arrow className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-6" />
        <Arrow className="absolute h-3.5 w-3.5 -translate-x-6 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
      </span>
    </>
  );
  if (/^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`tap group inline-flex items-center gap-2.5 text-[15px] font-medium ${className}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:0%_1px] group-hover:bg-right-bottom">
        {children}
      </span>
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/** Section opener: serif heading with optional supporting copy stacked directly beneath it. */
export function SectionHead({
  title,
  children,
  tone = "ink",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  tone?: "ink" | "night";
  className?: string;
}) {
  const muted = tone === "night" ? "text-on-night-2" : "text-ink-2";
  return (
    <div className={className}>
      <h2 className="font-serif display-md" data-reveal>
        {title}
      </h2>
      {children ? (
        <div className={`mt-5 max-w-[60ch] ${muted}`} data-reveal style={{ "--delay": "120ms" } as React.CSSProperties}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** Full-bleed photographic opener for inner pages. The header floats over it in white. */
export function PageHero({
  title,
  lede,
  image,
  alt,
  position = "center",
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  image: string;
  alt: string;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-hero className="relative flex min-h-[100svh] items-end overflow-hidden bg-night text-on-night">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="settle object-cover"
        style={{ objectPosition: position }}
      />
      <div className="scrim-strong absolute inset-0" aria-hidden />
      <div className="wrap relative pb-14 pt-40 md:pb-20">
        <div>
          <h1 className="rise max-w-[20ch] font-serif display-lg" style={{ animationDelay: "90ms" }}>
            {title}
          </h1>
          {lede ? (
            <p
              className="rise mt-6 max-w-[56ch] text-[17px] leading-relaxed text-white/80 md:text-lg"
              style={{ animationDelay: "180ms" }}
            >
              {lede}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function ProjectCard({
  project,
  sizes = "(min-width: 768px) 50vw, 100vw",
  aspect = "aspect-[4/3]",
  priority = false,
  index,
}: {
  project: Project;
  sizes?: string;
  aspect?: string;
  priority?: boolean;
  index?: number;
}) {
  const sector = sectorBySlug[project.sector];
  return (
    <Link href={`/work/${project.sector}/${project.slug}`} className="group block">
      <figure>
        <div className={`relative overflow-hidden rounded-[3px] bg-paper-2 ${aspect}`}>
          <Image
            src={project.image}
            alt={`${project.name}${project.location ? `, ${project.location}` : ""}`}
            fill
            sizes={sizes}
            priority={priority}
            className="grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] group-hover:scale-[1.045]"
          />
          <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight />
          </span>
        </div>
        <figcaption className="mt-5 flex items-start justify-between gap-6">
          <span>
            <span className="block text-[17px] font-medium leading-snug">{project.name}</span>
            <span className="mt-1 block text-[15px] text-ink-2">
              {sector.name}
              {project.location ? ` · ${project.location}` : ""}
            </span>
          </span>
          {index !== undefined ? (
            <span className="tabular pt-0.5 text-[13px] text-ink-3">{String(index + 1).padStart(2, "0")}</span>
          ) : null}
        </figcaption>
      </figure>
    </Link>
  );
}

export function RegisterTable({ entries }: { entries: RegisterEntry[] }) {
  const hasArea = entries.some((e) => e.area);
  return (
    <>
      {/* Phones: one stacked row per project, so nothing has to scroll sideways. */}
      <ol className="divide-y divide-line rounded-[3px] border border-line bg-surface sm:hidden">
        {entries.map((e, i) => (
          <li key={`${e.name}-${i}`} className="grid grid-cols-[2rem_1fr] gap-x-2 px-4 py-3.5">
            <span className="tabular pt-px text-[13px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block text-[15px] font-medium leading-snug">{e.name}</span>
              {e.location || e.area ? (
                <span className="mt-1 block text-[14px] text-ink-2">
                  {e.location || null}
                  {e.location && e.area ? " · " : null}
                  {e.area ? <span className="tabular">{formatArea(e.area)} sq m</span> : null}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ol>
      <RegisterTableWide entries={entries} hasArea={hasArea} />
    </>
  );
}

function RegisterTableWide({ entries, hasArea }: { entries: RegisterEntry[]; hasArea: boolean }) {
  return (
    <div className="hidden overflow-x-auto rounded-[3px] border border-line bg-surface sm:block">
      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="border-b border-line bg-paper-2/60 text-ink-2">
            <th scope="col" className="w-16 py-4 pl-5 pr-4 text-[12px] font-semibold uppercase tracking-[0.14em] align-bottom">
              No.
            </th>
            <th scope="col" className="py-4 pr-6 text-[12px] font-semibold uppercase tracking-[0.14em] align-bottom">
              Client / project
            </th>
            <th scope="col" className="w-[28%] py-4 pr-6 text-[12px] font-semibold uppercase tracking-[0.14em] align-bottom">
              Location
            </th>
            {hasArea ? (
              <th scope="col" className="w-[11rem] whitespace-nowrap py-4 pr-5 text-right text-[12px] font-semibold uppercase tracking-[0.14em] align-bottom">
                Plot / BUA (sq m)
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {entries.map((e, i) => (
            <tr key={`${e.name}-${i}`} className="border-b border-line align-top transition-colors last:border-0 hover:bg-paper">
              <td className="tabular py-3.5 pl-5 pr-4 text-ink-3">{String(i + 1).padStart(2, "0")}</td>
              <td className="py-3.5 pr-6 font-medium">{e.name}</td>
              <td className="py-3.5 pr-6 text-ink-2">{e.location || "—"}</td>
              {hasArea ? (
                <td className="tabular whitespace-nowrap py-3.5 pr-5 text-right text-ink-2">{e.area ? formatArea(e.area) : "—"}</td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatArea(a: string) {
  return a
    .split("/")
    .map((part) => {
      const n = Number(part.trim());
      return Number.isFinite(n) ? n.toLocaleString("en-IN") : part.trim();
    })
    .join(" / ");
}

/** Closing band used at the foot of most pages. */
export function CtaBand({
  image,
  alt,
  title,
  body,
  primary = { href: "/contact", label: "Start a project" },
  secondary,
}: {
  image: string;
  alt: string;
  title: React.ReactNode;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section data-tone="paper" className="relative overflow-hidden bg-night text-on-night">
      <Image src={image} alt={alt} fill sizes="100vw" className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-night/10" aria-hidden />
      <div className="wrap relative py-28 md:py-40">
        <div className="max-w-2xl" data-reveal>
          <h2 className="font-serif display-lg">{title}</h2>
          {body ? <p className="mt-6 max-w-[46ch] text-lg text-white/75">{body}</p> : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={primary.href} tone="light">
              {primary.label}
            </Button>
            {secondary ? (
              <Button href={secondary.href} tone="outline-light">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
