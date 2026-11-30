"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = { src: string; alt: string; caption?: string; span?: "wide" | "tall" | "big" };

const spans: Record<NonNullable<GalleryItem["span"]> | "none", string> = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  big: "sm:col-span-2 sm:row-span-2",
  none: "",
};

/** Masonry-style photo grid; any tile opens a keyboard-navigable lightbox. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const open = (i: number, el: HTMLButtonElement) => {
    lastTrigger.current = el;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => {
    dialog.current?.close();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setIndex(null);
      lastTrigger.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[220px] grid-cols-1 gap-3 sm:auto-rows-[200px] sm:grid-cols-2 md:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
        {items.map((it, i) => (
          <li key={`${i}-${it.src}`} className={spans[it.span ?? "none"]} data-reveal style={{ "--delay": `${(i % 4) * 70}ms` } as React.CSSProperties}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block h-full w-full overflow-hidden rounded-[3px] bg-paper-2 text-left"
              aria-label={`View photo: ${it.alt}`}
            >
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes={it.span === "big" || it.span === "wide" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] group-hover:scale-[1.05]"
              />
              {it.caption ? (
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/65 to-transparent p-4 pt-12 text-[14px] font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {it.caption}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 text-[14px] text-white/70 md:px-8">
              <span className="tabular">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={close} className="flex h-11 items-center gap-2 px-2 hover:text-white" autoFocus>
                Close
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
                  <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="rise object-contain px-4 md:px-24" />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur hover:bg-white/20 md:left-6"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 rotate-180" aria-hidden>
                  <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur hover:bg-white/20 md:right-6"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
                  <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </button>
            </div>
            <p className="px-5 py-5 text-center text-[15px] text-white/80 md:px-8">{current.caption ?? current.alt}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
