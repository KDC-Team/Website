import Image from "next/image";
import Link from "next/link";
import { HeroWindow } from "@/components/home/hero-window";
import { ArrowUpRight, Button, CtaBand, SectionHead, TextLink } from "@/components/ui";
import { clientLogos, office, principal, registerCount, sectors, stages, stats } from "@/content/site";
import { getProjects, homepageSelection } from "@/lib/content";

const stageImages = [office.drawings, office.presentationWide, office.meetingRoomWide];

export default async function Home() {
  const selected = homepageSelection(await getProjects());
  return (
    <>
      <HeroWindow image={office.designReview.src} alt={office.designReview.alt} stats={stats} />

      {/* Introduction */}
      <section className="wrap py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6 lg:col-span-6">
            <h2 className="font-serif display-md" data-reveal style={{ "--delay": "80ms" } as React.CSSProperties}>
              One studio carries each building from the <em>first site visit</em> to the day you move in.
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2" data-reveal style={{ "--delay": "160ms" } as React.CSSProperties}>
              <p className="text-ink-2">
                We began as Archivision, Vijay Kachroo&rsquo;s studio, and grew into a full practice of architecture,
                interiors and owner-side project management.
              </p>
              <p className="text-ink-2">
                Most of our work comes from clients we have built for before: schools that return for a new block,
                manufacturers who return for the next plant.
              </p>
            </div>
            <div className="mt-10" data-reveal>
              <TextLink href="/studio">About the studio</TextLink>
            </div>
          </div>
          <div className="relative md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
            <div data-reveal="mask" className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-paper-2">
              <Image src={office.entrance.src} alt={office.entrance.alt} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
            </div>
            <div
              data-reveal="mask"
              style={{ "--delay": "250ms" } as React.CSSProperties}
              className="absolute -bottom-10 -left-6 hidden aspect-[4/3] w-[46%] overflow-hidden rounded-[3px] border-[6px] border-paper bg-paper-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] md:block lg:-left-24"
            >
              <Image src={office.logoSign.src} alt={office.logoSign.alt} fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="border-t border-line bg-surface py-24 md:py-32">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
            <h2 className="max-w-[18ch] font-serif display-md">
              Campuses, plants and workplaces, <em>built</em>.
            </h2>
            <Button href="/work" tone="outline" className="shrink-0 self-start md:self-auto">
              All {Math.floor(registerCount / 10) * 10}+ projects
            </Button>
          </div>

          {/* One feature tile beside two stacked tiles, then two equal tiles: every edge lines up. */}
          <ul className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-12 md:auto-rows-[280px] lg:auto-rows-[320px]">
            {selected.map((p, i) => {
              const layout = [
                "md:col-span-7 md:row-span-2",
                "md:col-span-5",
                "md:col-span-5",
                "md:col-span-6",
                "md:col-span-6",
              ][i];
              const sector = sectors.find((s) => s.slug === p.sector)!;
              return (
                <li key={p.slug} className={layout} data-reveal style={{ "--delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                  <Link href={`/work/${p.sector}/${p.slug}`} className="group relative block h-full overflow-hidden rounded-[3px] bg-paper-2">
                    <Image
                      src={p.image}
                      alt={`${p.name}${p.location ? `, ${p.location}` : ""}`}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
                      className="grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-6">
                      <div>
                        <p className={`font-medium leading-snug ${i === 0 ? "text-xl md:text-2xl" : "text-[17px]"}`}>{p.name}</p>
                        <p className="mt-1 text-[14px] text-white/75">
                          {sector.name}
                          {p.location ? ` · ${p.location}` : ""}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
                  </div>
      </section>

      {/* Inside the studio */}
      <section className="py-24 md:py-36">
        <div className="wrap">
          <div data-reveal>
            <h2 className="font-serif display-md">
              Good buildings start at a <em>shared table</em>.
            </h2>
            <p className="mt-5 max-w-[60ch] text-ink-2">
              Our Noida studio is built around conversation: an open drawing floor, a boardroom lined with the buildings
              we&rsquo;ve delivered, and a planted terrace where most good ideas are argued out.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-12 md:gap-4">
            <figure className="md:col-span-8" data-reveal="mask">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] bg-paper-2 md:aspect-auto md:h-full md:min-h-[520px]">
                <Image src={office.teamWall.src} alt={office.teamWall.alt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover object-[50%_70%]" />
              </div>
            </figure>
            <div className="grid gap-3 md:col-span-4 md:gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2" data-reveal="mask" style={{ "--delay": "120ms" } as React.CSSProperties}>
                <Image src={office.cafeTable.src} alt={office.cafeTable.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2" data-reveal="mask" style={{ "--delay": "220ms" } as React.CSSProperties}>
                <Image src={office.terrace.src} alt={office.terrace.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2 md:col-span-4" data-reveal="mask">
              <Image src={office.studioFloorWide.src} alt={office.studioFloorWide.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2 md:col-span-4" data-reveal="mask" style={{ "--delay": "120ms" } as React.CSSProperties}>
              <Image src={office.courtyard.src} alt={office.courtyard.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-2 md:col-span-4" data-reveal="mask" style={{ "--delay": "220ms" } as React.CSSProperties}>
              <Image src={office.presentation.src} alt={office.presentation.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-3" data-reveal>
            <Button href="/studio">Meet the team</Button>
            <Button href="/careers" tone="outline">
              Work with us
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line bg-paper-2 py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title={<>Three stages, <em>one</em> team throughout.</>}>
            <p>Clients can take all three stages or bring us in for one. Most stay with us from concept to handover.</p>
            <div className="mt-6">
              <TextLink href="/services">Our services</TextLink>
            </div>
          </SectionHead>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <li
                key={s.number}
                className="group flex flex-col overflow-hidden rounded-[3px] bg-surface"
                data-reveal
                style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={stageImages[i].src}
                    alt={stageImages[i].alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] group-hover:scale-[1.04]"
                  />
                  <span className="tabular absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 text-[13px] font-medium backdrop-blur">
                    Stage {s.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-[1.75rem] leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[15px] text-ink-2">{s.summary}</p>
                  <p className="mt-auto pt-6 text-[13px] text-ink-3">{s.items.length} services in scope</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principal */}
      <section className="wrap py-24 md:py-36">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-5" data-reveal="mask">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-paper-2">
              <Image src={office.principalDesk.src} alt={office.principalDesk.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_center]" />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div data-reveal style={{ "--delay": "80ms" } as React.CSSProperties}>
              <p className="font-serif display-sm">
                More than <em>10 million sq ft</em> of institutional, industrial and residential buildings, delivered under
                one principal&rsquo;s standards for design, drawings and documentation.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-5" data-reveal style={{ "--delay": "160ms" } as React.CSSProperties}>
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-paper-2">
                <Image src={principal.headshot ?? principal.photo!} alt={`Portrait of ${principal.name}`} fill sizes="64px" className="object-cover" />
              </div>
              <div>
                <p className="font-medium">{principal.name}</p>
                <p className="text-[15px] text-ink-2">{principal.role}</p>
              </div>
            </div>
            <div className="mt-10" data-reveal>
              <TextLink href="/studio">Leadership and team</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="overflow-hidden border-y border-line bg-surface py-16 md:py-20" aria-label="Clients">
        <div className="wrap mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[48ch] text-[15px] text-ink-2">
            Schools, universities, manufacturers and corporates who have built with KDC, many of them more than once.
          </p>
        </div>
        <div className="relative [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee_80s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...clientLogos, ...clientLogos].map((src, i) => (
              <div key={`${src}-${i}`} className="relative mx-7 h-16 w-32 shrink-0 md:mx-9 md:h-20 md:w-40">
                <Image src={src} alt="" fill sizes="160px" className="object-contain opacity-70 mix-blend-multiply grayscale transition hover:opacity-100 hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        image={office.wallOfWork.src}
        alt={office.wallOfWork.alt}
        title={<>Have a site and a brief? <em>Let&rsquo;s talk.</em></>}
        body="Tell us about the site, the brief and the timeline, and we'll set up a first conversation with the studio."
        secondary={{ href: "/services", label: "How we work" }}
      />
    </>
  );
}
