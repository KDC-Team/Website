import type { Metadata } from "next";
import { KdcMark } from "@/components/kdc-mark";
import { adminConfigured } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default function LoginPage() {
  const ready = adminConfigured();
  return (
    <main className="flex min-h-svh items-center justify-center px-5 py-16">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 flex items-center gap-3">
          <KdcMark className="h-8 w-auto" />
          <span className="text-[15px] text-ink-2">Website admin</span>
        </div>
        <div className="rounded-[8px] border border-line bg-surface p-7 sm:p-8">
          <h1 className="font-serif text-[2.2rem] leading-tight">Sign in</h1>
          {ready ? (
            <>
              <p className="mt-2 text-[15px] text-ink-2">Manage the gallery and projects on kdcteam.com.</p>
              <LoginForm />
            </>
          ) : (
            <p className="mt-4 text-[15px] text-ink-2">
              The admin login hasn&rsquo;t been set up on this server yet. Your web developer needs to run{" "}
              <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px]">npm run admin:setup</code> and add the
              result to the site&rsquo;s environment settings.
            </p>
          )}
        </div>
        <p className="mt-6 text-center text-[13px] text-ink-3">For KDC staff only. Sessions end after 8 hours.</p>
      </div>
    </main>
  );
}
