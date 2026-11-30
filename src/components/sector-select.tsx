"use client";

import { useRouter } from "next/navigation";

export type SectorOption = { value: string; label: string; count: number; href: string };

/**
 * Sticky "Showing <sector> ⌄ · N projects" bar used on the Work page and every sector page.
 * The visible text is plain page type; the real <select> sits invisibly on top of it,
 * so it still opens the native picker and works with keyboards and screen readers.
 */
export function SectorSelect({
  options,
  value,
  count,
  replace = false,
}: {
  options: SectorOption[];
  /** "" for All work. */
  value: string;
  /** Number shown on the right. */
  count: number;
  /** Swap the URL in place (filtering on one page) instead of navigating to a new page. */
  replace?: boolean;
}) {
  const router = useRouter();
  const current = options.find((o) => o.value === value) ?? options[0];

  const go = (v: string) => {
    const href = options.find((o) => o.value === v)?.href;
    if (!href) return;
    if (replace) router.replace(href, { scroll: false });
    else router.push(href);
  };

  return (
    <div className="below-header sticky z-30 -mx-5 bg-paper/90 px-5 backdrop-blur-xl md:-mx-10 md:px-10 xl:-mx-16 xl:px-16">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-3.5 pt-4 md:pb-4 md:pt-5">
        <div className="flex min-w-0 items-baseline gap-3 md:gap-4">
          <label htmlFor="sector-filter" className="shrink-0 text-[14px] text-ink-3 md:text-[15px]">
            Showing
          </label>
          <span className="group relative inline-flex min-w-0 items-baseline gap-2 border-b border-ink/30 pb-0.5 transition-colors focus-within:border-ink hover:border-ink has-[:focus-visible]:rounded-[2px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent">
            <span className="truncate font-serif text-[1.3rem] leading-none md:text-[1.45rem]" aria-hidden>
              {current.value ? current.label : <em>{current.label}</em>}
            </span>
            <svg
              viewBox="0 0 20 20"
              aria-hidden
              className="h-3.5 w-3.5 shrink-0 translate-y-[-1px] text-ink-2 transition-transform duration-300 group-hover:translate-y-0.5"
            >
              <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <select
              id="sector-filter"
              value={current.value}
              onChange={(e) => go(e.target.value)}
              className="absolute -inset-y-2.5 inset-x-0 h-[calc(100%+20px)] w-full cursor-pointer appearance-none opacity-0"
            >
              {options.map((o) => (
                <option key={o.value || "all"} value={o.value}>
                  {o.label} ({o.count})
                </option>
              ))}
            </select>
          </span>
        </div>
        <p className="tabular shrink-0 pb-0.5 text-[14px] text-ink-3" aria-live="polite">
          {count} {count === 1 ? "project" : "projects"}
        </p>
      </div>
    </div>
  );
}
