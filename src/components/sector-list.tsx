"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "@/components/ui";

export type SectorRow = { slug: string; name: string; summary: string; count: number; image: string };

/** Sector index with a sticky preview that follows the hovered row (desktop). */
export function SectorList({ rows }: { rows: SectorRow[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <ul className="lg:col-span-7">
        {rows.map((r, i) => (
          <li key={r.slug} className="border-t border-line-night last:border-b">
            <Link
              href={`/work/${r.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-7"
            >
              <span className="tabular text-[13px] text-on-night-2">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span
                  className={`block font-serif text-[clamp(1.9rem,3.4vw,3.1rem)] leading-none transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 ${
                    active === i ? "text-white" : "text-white/55"
                  }`}
                >
                  {r.name}
                </span>
                <span className="mt-2 block text-[15px] text-on-night-2">{r.summary}</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="tabular hidden text-[14px] text-on-night-2 sm:block">{r.count} projects</span>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                    active === i ? "border-white bg-white text-ink" : "border-white/25 text-white"
                  }`}
                >
                  <Arrow />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[3px] bg-night-2">
          {rows.map((r, i) => (
            <Image
              key={r.slug}
              src={r.image}
              alt=""
              fill
              sizes="40vw"
              className={`grade object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-quart)] ${
                active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
