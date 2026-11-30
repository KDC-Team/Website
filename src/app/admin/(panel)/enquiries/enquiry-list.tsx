"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Enquiry, EnquiryStatus } from "@/lib/enquiries";
import { deleteEnquiryAction, setEnquiryStatusAction } from "../../actions";
import { btnSmall, card } from "../../ui";

const STATUS: Record<EnquiryStatus, { label: string; badge: string }> = {
  new: { label: "New", badge: "bg-accent text-white" },
  read: { label: "Read", badge: "bg-paper-2 text-ink-2" },
  replied: { label: "Replied", badge: "bg-kdc-green/25 text-ink" },
};

const FILTERS: { value: EnquiryStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
];

const when = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

export function EnquiryList({ enquiries }: { enquiries: Enquiry[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<EnquiryStatus | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const shown = filter === "all" ? enquiries : enquiries.filter((e) => e.status === filter);
  const count = (s: EnquiryStatus | "all") => (s === "all" ? enquiries.length : enquiries.filter((e) => e.status === s).length);

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) =>
    startTransition(async () => {
      setError(null);
      const res = await fn();
      if (!res.ok) setError(res.error ?? "Something went wrong.");
      router.refresh();
    });

  const toggle = (e: Enquiry) => {
    const opening = openId !== e.id;
    setOpenId(opening ? e.id : null);
    if (opening && e.status === "new") run(() => setEnquiryStatusAction(e.id, "read"));
  };

  if (!enquiries.length) {
    return <p className={`${card} mt-8 p-10 text-center text-ink-2`}>No enquiries yet. They&rsquo;ll appear here as soon as someone uses the Contact form.</p>;
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter enquiries">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={`inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[14px] font-medium transition-colors ${
              filter === f.value ? "bg-ink text-paper" : "border border-line bg-surface text-ink-2 hover:border-ink hover:text-ink"
            }`}
          >
            {f.label}
            <span className={`tabular text-[12px] ${filter === f.value ? "text-paper/60" : "text-ink-3"}`}>{count(f.value)}</span>
          </button>
        ))}
      </div>
      {error ? (
        <p role="alert" className="mt-4 rounded-[6px] bg-brick/10 px-4 py-3 text-[14px] text-brick">
          {error}
        </p>
      ) : null}

      <ul className={`${card} mt-6 divide-y divide-line ${pending ? "opacity-80" : ""}`} aria-busy={pending}>
        {shown.map((e) => {
          const open = openId === e.id;
          const subject = encodeURIComponent(`Re: your enquiry to Kachroo Design Consultants${e.type ? ` (${e.type})` : ""}`);
          return (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => toggle(e)}
                aria-expanded={open}
                className="flex w-full items-start gap-4 p-4 text-left transition-colors hover:bg-paper sm:p-5"
              >
                <span className={`mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-medium ${STATUS[e.status].badge}`}>
                  {STATUS[e.status].label}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate ${e.status === "new" ? "font-semibold" : "font-medium"}`}>
                    {e.name}
                    {e.organisation ? <span className="font-normal text-ink-2"> · {e.organisation}</span> : null}
                  </span>
                  <span className="mt-0.5 block truncate text-[14px] text-ink-2">
                    {[e.type, e.location].filter(Boolean).join(" · ") || "General enquiry"} — {e.message}
                  </span>
                </span>
                <span className="hidden shrink-0 text-[13px] text-ink-3 sm:block">{when(e.createdAt)}</span>
              </button>

              {open ? (
                <div className="border-t border-line bg-paper/60 px-4 pb-5 pt-4 sm:px-5">
                  <dl className="grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
                    <Field label="Email">
                      <a href={`mailto:${e.email}`} className="text-accent hover:underline">
                        {e.email}
                      </a>
                    </Field>
                    <Field label="Phone">
                      {e.phone ? (
                        <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className="tabular text-accent hover:underline">
                          {e.phone}
                        </a>
                      ) : (
                        "—"
                      )}
                    </Field>
                    <Field label="Project type">{e.type ?? "—"}</Field>
                    <Field label="Site location">{e.location ?? "—"}</Field>
                    <Field label="Received">{when(e.createdAt)}</Field>
                  </dl>
                  <p className="mt-5 whitespace-pre-wrap rounded-[6px] border border-line bg-surface p-4 text-[15px] leading-relaxed">{e.message}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${e.email}?subject=${subject}`}
                      onClick={() => e.status !== "replied" && run(() => setEnquiryStatusAction(e.id, "replied"))}
                      className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-accent"
                    >
                      Reply by email
                    </a>
                    {e.status !== "replied" ? (
                      <button type="button" className={btnSmall} disabled={pending} onClick={() => run(() => setEnquiryStatusAction(e.id, "replied"))}>
                        Mark as replied
                      </button>
                    ) : null}
                    {e.status !== "new" ? (
                      <button type="button" className={btnSmall} disabled={pending} onClick={() => run(() => setEnquiryStatusAction(e.id, "new"))}>
                        Mark as new
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className={`${btnSmall} ml-auto hover:!border-brick hover:!text-brick`}
                      disabled={pending}
                      onClick={() => {
                        if (confirm(`Delete the enquiry from ${e.name}? This can't be undone.`)) {
                          setOpenId(null);
                          run(() => deleteEnquiryAction(e.id));
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
        {shown.length === 0 ? <li className="p-8 text-center text-ink-2">No enquiries here.</li> : null}
      </ul>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[13px] text-ink-3">{label}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
