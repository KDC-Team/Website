"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/projects", label: "Projects" },
];

export function AdminNav({ newEnquiries = 0 }: { newEnquiries?: number }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1">
      {items.map((it) => {
        const active = pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex items-center rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors sm:px-3.5 ${
              active ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
            }`}
          >
            {it.label}
            {it.href === "/admin/enquiries" && newEnquiries > 0 ? (
              <span
                className="tabular ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-white"
                aria-label={`${newEnquiries} new`}
              >
                {newEnquiries}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
