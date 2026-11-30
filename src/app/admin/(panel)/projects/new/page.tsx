import type { Metadata } from "next";
import { sectors } from "@/content/site";
import { ProjectForm } from "../project-form";

export const metadata: Metadata = { title: "New project" };

export default function NewProjectPage() {
  return <ProjectForm sectors={sectors.map((s) => ({ slug: s.slug, name: s.name }))} />;
}
