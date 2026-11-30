export type SectorSlug =
  | "institutional"
  | "industrial"
  | "corporate"
  | "interiors"
  | "residential"
  | "hospitality"
  | "pmc";

export type RegisterEntry = {
  name: string;
  location: string | null;
  /** Plot area / built-up area in sq m, as recorded ("9990 / 5744" or "3000"). */
  area: string | null;
};

export type Sector = {
  slug: SectorSlug;
  name: string;
  /** One line used on cards and in the sector index. */
  summary: string;
  cover: string;
};

export type Project = {
  /** Stable id. Never shown; survives renames. */
  id: string;
  /** URL segment, derived from the name. */
  slug: string;
  name: string;
  sector: SectorSlug;
  location?: string;
  /** Cover image. */
  image: string;
  /** Further photographs shown on the project page. */
  images?: string[];
  /** Plot / built-up area in sq m, where known. */
  area?: string;
  /** Optional paragraph(s) for the project page. */
  description?: string;
  /** The first five featured projects fill "Selected work" on the homepage. */
  featured?: boolean;
};

export type GallerySpan = "wide" | "tall" | "big";

/** A photograph in the "Life at KDC" gallery on the Studio page. */
export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  span?: GallerySpan;
};

export type Person = {
  name: string;
  role: string;
  photo?: string;
  /** Square crop for small avatars. Falls back to `photo`. */
  headshot?: string;
  bio: string;
  credentials?: string[];
};
