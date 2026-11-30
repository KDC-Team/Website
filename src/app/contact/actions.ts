"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { EnquiryError, looksLikeSpam, parseEnquiry, rateLimited, saveEnquiry } from "@/lib/enquiries";
import { recordsAvailable } from "@/lib/store";

export type EnquiryResult = { ok: true } | { ok: false; error: string } | null;

export async function submitEnquiry(_prev: EnquiryResult, form: FormData): Promise<EnquiryResult> {
  // Bots get a normal-looking success so they don't learn to work around the checks.
  if (looksLikeSpam(form)) return { ok: true };

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "local").trim();
  if (rateLimited(ip)) {
    return { ok: false, error: "We've received several enquiries from you just now. Please try again in a few minutes." };
  }

  try {
    const data = parseEnquiry(form);
    if (!recordsAvailable()) throw new Error("Enquiry storage is not configured (DATA_ENCRYPTION_KEY missing).");
    await saveEnquiry(data);
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    if (e instanceof EnquiryError) return { ok: false, error: e.message };
    console.error("[contact]", e);
    return { ok: false, error: "Sorry, your enquiry couldn't be sent just now. Please email us instead." };
  }
}
