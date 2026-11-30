import type { Metadata } from "next";
import { loadGallery } from "@/lib/content";
import { GalleryEditor } from "./gallery-editor";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryAdminPage() {
  return <GalleryEditor initial={await loadGallery()} />;
}
