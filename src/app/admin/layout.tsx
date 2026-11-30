import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | KDC Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-paper text-[16px]">{children}</div>;
}
