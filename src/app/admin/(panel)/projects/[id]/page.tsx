import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sectors } from "@/content/site";
import { loadProjects } from "@/lib/content";
import { ProjectForm } from "../project-form";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = (await loadProjects()).find((p) => p.id === id);
  if (!project) notFound();
  return <ProjectForm key={project.id} project={project} sectors={sectors.map((s) => ({ slug: s.slug, name: s.name }))} />;
}
