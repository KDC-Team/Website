import Link from "next/link";
import { KdcMark } from "@/components/kdc-mark";
import { requireAdmin } from "@/lib/auth";
import { loadEnquiries } from "@/lib/enquiries";
import { recordsAvailable } from "@/lib/store";
import { logoutAction } from "../actions";
import { AdminNav } from "./nav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  const newEnquiries = recordsAvailable() ? (await loadEnquiries().catch(() => [])).filter((e) => e.status === "new").length : 0;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-5 sm:gap-6 md:px-8">
          <Link href="/admin" className="flex shrink-0 items-center gap-2.5" aria-label="Admin home">
            <KdcMark className="h-6 w-auto" />
            <span className="hidden text-[14px] text-ink-2 sm:inline">Admin</span>
          </Link>
          <AdminNav newEnquiries={newEnquiries} />
          <div className="ml-auto flex items-center gap-4 text-[14px]">
            <a href="/" target="_blank" rel="noreferrer" className="hidden text-ink-2 hover:text-ink sm:inline">
              View website ↗
            </a>
            <form action={logoutAction}>
              <button type="submit" className="text-ink-2 underline-offset-4 hover:text-ink hover:underline" title={`Signed in as ${user}`}>
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1200px] px-5 pb-32 pt-10 md:px-8">{children}</main>
    </>
  );
}
