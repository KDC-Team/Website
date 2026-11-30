/* eslint-disable @next/next/no-img-element -- admin thumbnails, no optimisation needed */
import type { Metadata } from "next";
import Link from "next/link";
import { loadGallery, loadProjects } from "@/lib/content";
import { loadEnquiries } from "@/lib/enquiries";
import { recordsAvailable } from "@/lib/store";
import { card } from "../ui";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminHome() {
  const [gallery, projects, enquiries] = await Promise.all([
    loadGallery(),
    loadProjects(),
    recordsAvailable() ? loadEnquiries().catch(() => []) : Promise.resolve([]),
  ]);
  const fresh = enquiries.filter((e) => e.status === "new");
  const tiles = [
    {
      href: "/admin/gallery",
      title: "Gallery",
      count: `${gallery.length} photos`,
      body: "The “Life at KDC” photos on the Studio page. Add, caption, reorder or remove photos.",
      thumbs: gallery.slice(0, 4).map((g) => g.src),
    },
    {
      href: "/admin/projects",
      title: "Projects",
      count: `${projects.length} projects`,
      body: "Projects on the Work pages and homepage: names, sectors, locations, descriptions and photos.",
      thumbs: projects.slice(0, 4).map((p) => p.image),
    },
  ];
  return (
    <>
      <h1 className="font-serif text-[2.6rem] leading-tight">Welcome back</h1>
      <p className="mt-2 max-w-[60ch] text-ink-2">
        Changes you save here appear on the live website straight away. Nothing needs to be changed in the code.
      </p>
      <Link
        href="/admin/enquiries"
        className={`${card} group mt-10 flex flex-wrap items-center justify-between gap-4 p-6 transition-shadow hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.3)]`}
      >
        <div>
          <h2 className="font-serif text-[1.9rem] leading-none">Enquiries</h2>
          <p className="mt-2 text-[15px] text-ink-2">
            {fresh.length
              ? `${fresh.length} new ${fresh.length === 1 ? "enquiry" : "enquiries"} waiting. Latest from ${fresh[0].name}.`
              : enquiries.length
                ? `No new enquiries. ${enquiries.length} in total.`
                : "Messages from the Contact page will appear here."}
          </p>
        </div>
        <span className="text-[15px] font-medium text-accent group-hover:underline">Open enquiries →</span>
      </Link>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className={`${card} group block overflow-hidden transition-shadow hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.3)]`}>
            <div className="grid grid-cols-4 gap-0.5 bg-paper-2">
              {t.thumbs.map((src, i) => (
                <img key={i} src={src} alt="" className="aspect-square w-full object-cover" loading="lazy" />
              ))}
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-[1.9rem] leading-none">{t.title}</h2>
                <span className="tabular text-[14px] text-ink-3">{t.count}</span>
              </div>
              <p className="mt-3 text-[15px] text-ink-2">{t.body}</p>
              <p className="mt-5 text-[15px] font-medium text-accent group-hover:underline">Manage {t.title.toLowerCase()} →</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
