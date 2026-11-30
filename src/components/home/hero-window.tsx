"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { KDC_C_ARMS, KDC_C_LENS, KDC_D, KDC_K, KDC_VIEWBOX as VB } from "@/content/kdc-letterforms";

export type HeroStat = { value: string; label: string };

const ease = [0.16, 1, 0.3, 1] as const;

/** Scroll progress at which the big logo lands in the navbar. */
const DOCK = 0.45;
/** Progress at which the headline has fully settled and the intro hands over to a normal hero. */
const HANDOFF = 0.65;
/** Remembers, for this browser tab, that the intro has played. */
const SEEN_KEY = "kdc-intro-seen";

/**
 * The KDC logo fills the first screen on the paper page. Scrolling shrinks it
 * up into the navbar while the page fades away to the studio photograph, where
 * the headline and numbers settle in.
 *
 * It only ever plays forwards: once the logo has docked, scrolling back up never
 * brings it back, and once the headline settles the section collapses into a
 * normal photo hero. It plays once per visit; returning to the homepage later in
 * the same session starts straight on the photograph.
 */
export function HeroWindow({ image, alt, stats }: { image: string; alt: string; stats: HeroStat[] }) {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const markBox = useRef<HTMLDivElement>(null);

  const [done, setDone] = useState(false);
  const pendingScroll = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const spring = useSpring(scrollYProgress, { stiffness: 160, damping: 34, restDelta: 0.0005 });

  // Once the logo has docked, progress only ratchets forward, so scrolling up can't undo the intro.
  const peak = useRef(0);
  const p = useTransform(spring, (v) => {
    if (peak.current >= DOCK || v >= DOCK) peak.current = Math.max(peak.current, v);
    return peak.current >= DOCK ? peak.current : v;
  });

  // Seen it already this visit? Start on the photograph.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) setDone(true);
    } catch {}
  }, []);

  // When handing over, keep what's on screen exactly where it is.
  useLayoutEffect(() => {
    if (!done) return;
    if (pendingScroll.current !== null) {
      window.scrollTo({ top: pendingScroll.current, behavior: "instant" });
      pendingScroll.current = null;
    }
    window.dispatchEvent(new Event("hero-tone"));
  }, [done]);

  // Where the navbar logo sits, relative to the big logo's resting position.
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const ds = useMotionValue(0.05);

  useEffect(() => {
    const measure = () => {
      const box = markBox.current;
      const target = document.getElementById("header-mark");
      if (!box || !target) return;
      const t = target.getBoundingClientRect();
      // offset* ignores transforms, so this is the big logo's untransformed box in the (viewport-pinned) stage.
      dx.set(t.left - box.offsetLeft);
      dy.set(t.top - box.offsetTop);
      ds.set(t.width / box.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [dx, dy, ds]);

  const t = useTransform(p, (v) => {
    const k = Math.min(Math.max(v / DOCK, 0), 1);
    return k * k * (3 - 2 * k);
  });
  const x = useTransform([t, dx], ([k, d]: number[]) => k * d);
  const y = useTransform([t, dy], ([k, d]: number[]) => k * d);
  const scale = useTransform([t, ds], ([k, s]: number[]) => 1 + (s - 1) * k);
  const blue = useTransform(p, [DOCK - 0.12, DOCK], ["#17449b", "#ffffff"]);
  const green = useTransform(p, [DOCK - 0.12, DOCK], ["#8dc63f", "#ffffff"]);
  const markOpacity = useTransform(p, [DOCK - 0.005, DOCK], [1, 0]);

  const plateOpacity = useTransform(p, [0.12, DOCK - 0.05], [1, 0]);
  const imageScale = useTransform(p, [0, HANDOFF], [1.12, 1]);
  const introOpacity = useTransform(p, [0, 0.06], [1, 0]);
  const headlineOpacity = useTransform(p, [DOCK, DOCK + 0.15], [0, 1]);
  const headlineY = useTransform(p, [DOCK, DOCK + 0.2], ["14%", "0%"]);

  // Tell the navbar whether it sits on the paper page, and whether the logo has landed.
  useMotionValueEvent(p, "change", (v) => {
    const el = section.current;
    if (!el) return;
    const plate = v < 0.25 ? "1" : "0";
    const docked = v >= DOCK ? "1" : "0";
    if (el.dataset.plate !== plate || el.dataset.docked !== docked) {
      el.dataset.plate = plate;
      el.dataset.docked = docked;
      window.dispatchEvent(new Event("hero-tone"));
    }
    if (v >= HANDOFF && !done) {
      // While pinned, the stage sits at the top of the screen whatever the scroll, so the
      // equivalent position in the short hero is only whatever was scrolled past the pin.
      const scrollable = el.offsetHeight - window.innerHeight;
      pendingScroll.current = Math.max(0, window.scrollY - scrollable);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setDone(true);
    }
  });

  if (reduced || done) {
    return (
      <section ref={section} data-hero data-plate="0" data-docked="1" className="relative flex min-h-[100svh] items-end overflow-hidden bg-night text-white">
        <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover object-[60%_center]" />
        <div className="scrim-strong absolute inset-0" aria-hidden />
        <Headline stats={stats} />
      </section>
    );
  }

  const letter = { duration: 1.1, ease, delay: 0.35 };

  return (
    <section ref={section} data-hero data-plate="1" data-docked="0" className="relative h-[180svh] md:h-[240svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-night text-white">
        <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
          <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover object-[60%_center]" />
        </motion.div>
        <div className="scrim-strong absolute inset-0" aria-hidden />

        {/* The paper page the logo first sits on. */}
        <motion.div className="absolute inset-0 bg-paper" style={{ opacity: plateOpacity }} aria-hidden />

        {/* First-screen caption. */}
        <motion.div
          className="wrap absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-6 text-ink md:pb-8"
          style={{ opacity: introOpacity }}
        >
          <p className="max-w-[30ch] text-[15px] font-medium leading-snug md:text-lg">
            Kachroo Design Consultants. Architecture, interiors and project management.
          </p>
          <p className="shrink-0 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-2">Scroll</p>
        </motion.div>

        <motion.div style={{ opacity: headlineOpacity, y: headlineY }} className="absolute inset-x-0 bottom-0">
          <Headline stats={stats} />
        </motion.div>

        {/* The big logo, centred, then flown into the navbar. */}
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
          <motion.div
            ref={markBox}
            className="w-[min(78vw,calc(56svh*1.747))]"
            style={{ x, y, scale, opacity: markOpacity, transformOrigin: "0 0" }}
          >
            <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="block w-full overflow-visible">
              <motion.path style={{ fill: blue }} d={KDC_K} initial={{ x: -420, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={letter} />
              <motion.g initial={{ x: 420, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={letter}>
                <motion.path style={{ fill: blue }} d={KDC_C_ARMS} />
                <motion.path style={{ fill: blue }} d={KDC_C_LENS} />
              </motion.g>
              <motion.path
                style={{ fill: green }}
                fillRule="evenodd"
                d={KDC_D}
                initial={{ y: 320, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ ...letter, delay: 0.2 }}
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Headline({ stats }: { stats: HeroStat[] }) {
  return (
    <div className="wrap relative pb-10 md:pb-14">
      <h1 className="max-w-[16ch] font-serif display-lg">
        Buildings for the way India <em>learns, makes</em> and works.
      </h1>
      <dl className="mt-14 grid grid-cols-2 border-t border-white/20 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`pb-2 pt-6 ${i % 2 ? "pl-5" : ""} md:pl-0 ${i > 0 ? "md:border-l md:border-white/20 md:pl-6" : ""}`}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="tabular font-serif text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{s.value}</dd>
            <dd className="mt-2 text-[14px] text-white/70">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
