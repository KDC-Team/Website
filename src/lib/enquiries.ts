import "server-only";
import { deleteRecord, listRecords, newRecordId, putRecord } from "./store";

/** A project enquiry from the Contact page. */
export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  organisation?: string;
  email: string;
  phone?: string;
  type?: string;
  location?: string;
  message: string;
  status: EnquiryStatus;
};

export type EnquiryStatus = "new" | "read" | "replied";
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["new", "read", "replied"];

const COLLECTION = "enquiries";

export class EnquiryError extends Error {}

function text(v: FormDataEntryValue | null, field: string, max: number, required = false) {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s && required) throw new EnquiryError(`Please fill in ${field}.`);
  if (s.length > max) throw new EnquiryError(`${field[0].toUpperCase()}${field.slice(1)} is too long.`);
  return s || undefined;
}

export function parseEnquiry(form: FormData): Omit<Enquiry, "id" | "createdAt" | "status"> {
  const email = text(form.get("email"), "your email", 200, true)!;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new EnquiryError("Please check your email address.");
  const phone = text(form.get("phone"), "the phone number", 40);
  if (phone && !/^[+\d\s()./-]{6,}$/.test(phone)) throw new EnquiryError("Please check the phone number.");
  return {
    name: text(form.get("name"), "your name", 120, true)!.replace(/\s+/g, " "),
    organisation: text(form.get("organisation"), "the organisation", 160),
    email,
    phone,
    type: text(form.get("type"), "the project type", 80),
    location: text(form.get("location"), "the site location", 160),
    message: text(form.get("message"), "a few words about the project", 5000, true)!,
  };
}

export async function saveEnquiry(data: Omit<Enquiry, "id" | "createdAt" | "status">) {
  const id = newRecordId();
  const enquiry: Enquiry = { id, createdAt: new Date().toISOString(), status: "new", ...data };
  for (const k of Object.keys(enquiry) as (keyof Enquiry)[]) if (enquiry[k] === undefined) delete enquiry[k];
  await putRecord(COLLECTION, id, enquiry);
  return enquiry;
}

/** Newest first. */
export async function loadEnquiries() {
  const all = await listRecords<Enquiry>(COLLECTION);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus) {
  const current = (await loadEnquiries()).find((e) => e.id === id);
  if (!current || current.status === status) return;
  await putRecord(COLLECTION, id, { ...current, status });
}

export async function removeEnquiry(id: string) {
  await deleteRecord(COLLECTION, id);
}

// --- Spam protection for the public form ------------------------------------
// A hidden "website" field (bots fill it, people can't see it), a minimum time on the page,
// and at most five enquiries per address per 10 minutes on each server instance.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

export function looksLikeSpam(form: FormData) {
  if (String(form.get("website") ?? "").trim()) return true;
  const started = Number(form.get("started"));
  return !Number.isFinite(started) || Date.now() - started < 3000;
}

export function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 10_000) recent.clear();
  return false;
}
