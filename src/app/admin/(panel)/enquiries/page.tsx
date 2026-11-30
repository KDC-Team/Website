import type { Metadata } from "next";
import { loadEnquiries } from "@/lib/enquiries";
import { recordsAvailable } from "@/lib/store";
import { EnquiryList } from "./enquiry-list";

export const metadata: Metadata = { title: "Enquiries" };

export default async function EnquiriesPage() {
  const ready = recordsAvailable();
  const enquiries = ready ? await loadEnquiries() : [];
  return (
    <>
      <h1 className="font-serif text-[2.6rem] leading-tight">Enquiries</h1>
      <p className="mt-2 max-w-[62ch] text-ink-2">
        Messages sent from the{" "}
        <a href="/contact" target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">
          Contact page
        </a>
        , newest first. Open one to read it, then reply by email or phone.
      </p>
      {ready ? (
        <EnquiryList enquiries={enquiries} />
      ) : (
        <p role="alert" className="mt-8 rounded-[6px] bg-brick/10 px-4 py-3 text-[15px] text-brick">
          Enquiries can&rsquo;t be stored yet: this server needs a <code>DATA_ENCRYPTION_KEY</code>. Your web developer can
          create one with <code>npm run admin:setup</code>. Until then, the Contact form asks visitors to email you instead.
        </p>
      )}
    </>
  );
}
