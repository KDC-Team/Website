"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { KdcMark } from "@/components/kdc-mark";
import { Arrow } from "@/components/ui";
import { company, nav } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(false);
  // False while the home hero's big logo is still on its way up to the bar.
  const [logoDocked, setLogoDocked] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      // On the home hero, the logo screen is a white page: treat it like the page, not the photo.
      setOverHero(!!hero && y < hero.offsetHeight - 88 && hero.dataset.plate !== "1");
      setLogoDocked(!hero || hero.dataset.docked !== "0");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hero-tone", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hero-tone", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = overHero || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          open
            ? "bg-transparent text-on-night"
            : overHero
              ? "bg-transparent text-white"
              : "bg-paper/90 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-xl"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
          <Link href="/" className="flex items-center gap-3.5" aria-label={`${company.name}, home`}>
            <span id="header-mark" className={`block ${logoDocked || open ? "opacity-100" : "opacity-0"}`}>
              <KdcMark mono={light} className="block h-7 w-12 md:h-8 md:w-14" />
            </span>
            <span className="hidden border-l border-current/25 pl-3.5 leading-none sm:block">
              <span className="block text-[14px] font-semibold tracking-[0.02em]">KACHROO</span>
              <span className="mt-1 block text-[11.5px] tracking-[0.04em] opacity-75">Design Consultants</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav
                .filter((item) => item.href !== "/contact")
                .map((item) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className="relative py-2 text-[15px] font-medium opacity-90 transition-opacity after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:opacity-100 hover:after:scale-x-100 aria-[current=page]:opacity-100 aria-[current=page]:after:scale-x-100"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={`group hidden h-11 items-center gap-2.5 rounded-full px-5 text-[14px] font-medium transition-colors duration-300 sm:inline-flex ${
                light ? "bg-white text-ink hover:bg-paper" : "bg-ink text-paper hover:bg-accent"
              }`}
            >
              Start a project
              <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Kept outside <header>: its backdrop-filter would trap this fixed overlay inside the bar. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-night text-on-night lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between pb-10 pt-28">
          <ul>
            {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
              <li key={item.href} className="border-b border-line-night">
                <Link
                  href={item.href}
                  className="rise flex items-baseline justify-between py-4 font-serif text-[2.6rem] leading-tight"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {item.label}
                  <span className="tabular font-sans text-[13px] text-on-night-2">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 space-y-1 text-on-night-2">
            <a href={`mailto:${company.email}`} className="block py-1.5 text-on-night">
              {company.email}
            </a>
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="block py-1.5">
                {p.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
