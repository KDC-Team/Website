"use client";

import { usePathname } from "next/navigation";

/** Renders the public site's chrome (header, footer) everywhere except the admin portal. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname.startsWith("/admin") ? null : <>{children}</>;
}
