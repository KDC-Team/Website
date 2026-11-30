"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "@/app/contact/actions";
import { company, sectors } from "@/content/site";

/** Sends the enquiry to the studio; it appears under Enquiries in the admin portal. */
export function ContactForm() {
  const [state, send, pending] = useActionState(submitEnquiry, null);
  const started = useRef<HTMLInputElement>(null);
  const thanks = useRef<HTMLDivElement>(null);

  // Lets the server ignore forms submitted faster than a person could fill them in.
  useEffect(() => {
    if (started.current) started.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state?.ok) thanks.current?.focus();
  }, [state]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    // Submitting by hand (not via the form's action prop) keeps what was typed if there's an error.
    startTransition(() => send(new FormData(form)));
  }

  if (state?.ok) {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="outline-none">
        <p className="font-serif display-sm">
          Thank you. <em>We&rsquo;ve got it.</em>
        </p>
        <p className="mt-4 max-w-[52ch] text-ink-2">
          Your enquiry has reached the studio. We&rsquo;ll come back to you, usually within two working days. If it&rsquo;s urgent,
          call us on{" "}
          <a href={company.phones[0].href} className="tabular underline decoration-line underline-offset-4 hover:decoration-ink">
            {company.phones[0].label}
          </a>
          .
        </p>
      </div>
    );
  }

  const field =
    "mt-2 block w-full rounded-[3px] border border-line bg-paper px-4 py-3 text-[16px] text-ink placeholder:text-ink-3 transition-colors focus:border-ink focus:bg-surface focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {/* Spam traps: invisible to people, filled in by bots. */}
      <input ref={started} type="hidden" name="started" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        <span className="text-[14px] font-medium">Name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="text-[14px] font-medium">
          Organisation <span className="font-normal text-ink-3">(optional)</span>
        </span>
        <input name="organisation" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className="text-[14px] font-medium">Email</span>
        <input name="email" type="email" required autoComplete="email" inputMode="email" className={field} />
      </label>
      <label className="block">
        <span className="text-[14px] font-medium">
          Phone <span className="font-normal text-ink-3">(optional)</span>
        </span>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} />
      </label>
      <label className="block">
        <span className="text-[14px] font-medium">Project type</span>
        <select name="type" defaultValue="" className={`${field} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3E%3Cpath d=%27m6 8 4 4 4-4%27 stroke=%27%23555%27 fill=%27none%27 stroke-width=%271.5%27/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10`}>
          <option value="">Select a sector</option>
          {sectors.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="block">
        <span className="text-[14px] font-medium">
          Site location <span className="font-normal text-ink-3">(optional)</span>
        </span>
        <input name="location" autoComplete="address-level2" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-[14px] font-medium">About the project</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder="Site size, brief, budget range, timeline…"
        />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-[15px] ${state && !state.ok ? "text-brick" : "text-ink-2"}`} aria-live="polite" role={state && !state.ok ? "alert" : undefined}>
          {state && !state.ok ? (
            <>
              {state.error}{" "}
              <a href={`mailto:${company.email}`} className="underline underline-offset-4">
                {company.email}
              </a>
            </>
          ) : (
            "We only use these details to reply to your enquiry."
          )}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-8 text-[15px] font-medium text-paper transition-colors hover:bg-accent disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
