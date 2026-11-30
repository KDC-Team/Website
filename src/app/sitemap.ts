import type { MetadataRoute } from "next";
import { company, sectors } from "@/content/site";
import { getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const routes = [
    "",
    "/work",
    "/services",
    "/studio",
    "/careers",
    "/contact",
    ...sectors.map((s) => `/work/${s.slug}`),
    ...projects.map((p) => `/work/${p.sector}/${p.slug}`),
  ];
  return routes.map((r) => ({ url: `${company.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
