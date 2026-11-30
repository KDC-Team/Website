import { register } from "./register";
import type { GalleryImage, Person, Project, Sector, SectorSlug } from "./types";

export const company = {
  name: "Kachroo Design Consultants",
  legalName: "Kachroo Design Consultants (P) Ltd.",
  short: "KDC",
  url: "https://kdcteam.com",
  email: "search@kdcteam.com",
  phones: [
    { label: "+91 75031 23111", href: "tel:+917503123111" },
    { label: "0120 412 1525", href: "tel:+911204121525" },
  ],
  offices: [
    {
      label: "Studio",
      lines: ["B-74, Sector 64", "Noida 201301, Uttar Pradesh"],
      map: "https://maps.google.com/?q=B-74+Sector+64+Noida+201301",
    },
    {
      label: "Registered office",
      lines: [
        "341, 3rd Floor, Vardhman Sunrise Plaza",
        "Plot 1, LSC, Vasundhara Enclave",
        "New Delhi 110096",
      ],
      map: "https://maps.google.com/?q=Vardhman+Sunrise+Plaza+Vasundhara+Enclave+New+Delhi",
    },
  ],
  description:
    "Architecture, interiors and project management practice in Noida, delivering institutional, industrial, corporate and residential buildings across India for over two decades.",
};

export const sectors: Sector[] = [
  {
    slug: "institutional",
    name: "Institutional",
    summary: "Schools, colleges, hospitals and medical campuses.",
    cover: "/images/projects/parichay-academic-lawn.jpg",
  },
  {
    slug: "industrial",
    name: "Industrial",
    summary: "Manufacturing plants, packaging units and publishing facilities.",
    cover: "/images/projects/sidwal-refrigeration.jpg",
  },
  {
    slug: "corporate",
    name: "IT & Corporate",
    summary: "Headquarters, software campuses and commercial offices.",
    cover: "/images/projects/ar-airways-noida.jpg",
  },
  {
    slug: "interiors",
    name: "Interiors",
    summary: "Workplaces, hospitality, retail and private interiors.",
    cover: "/images/projects/interior-5.jpg",
  },
  {
    slug: "residential",
    name: "Residential",
    summary: "Private homes and group housing.",
    cover: "/images/projects/project-1.jpg",
  },
  {
    slug: "hospitality",
    name: "Hospitality & Housing",
    summary: "Hotels, resorts, guest houses and township housing.",
    cover: "/images/projects/other-2.jpg",
  },
  {
    slug: "pmc",
    name: "Project Management",
    summary: "Owner-side management of time, cost and quality on site.",
    cover: "/images/projects/other-1.jpg",
  },
];

export const sectorBySlug = Object.fromEntries(sectors.map((s) => [s.slug, s])) as Record<
  SectorSlug,
  Sector
>;

/**
 * Starting set of projects. Once the client saves anything in the admin portal, the saved copy
 * (see src/lib/content.ts) replaces this list on the live site. Latest renders are kept first so they
 * lead the Work page and sector pages; the first five `featured` projects fill the homepage.
 */
const parichay = "Parichay Campus";

export const seedProjects: Project[] = ([
  { slug: "parichay-academic-corner", name: `${parichay}, Academic Block`, sector: "institutional", image: "/images/projects/parichay-academic-corner.jpg", featured: true },
  { slug: "parichay-admin-forecourt", name: `${parichay}, Admin Block`, sector: "institutional", image: "/images/projects/parichay-admin-forecourt.jpg" },
  { slug: "parichay-academic-lawn", name: `${parichay}, Academic Lawn`, sector: "institutional", image: "/images/projects/parichay-academic-lawn.jpg" },
  { slug: "parichay-admin-entrance", name: `${parichay}, Main Entrance`, sector: "institutional", image: "/images/projects/parichay-admin-entrance.jpg" },
  { slug: "parichay-academic-front", name: `${parichay}, Academic Court`, sector: "institutional", image: "/images/projects/parichay-academic-front.jpg" },
  { slug: "parichay-admin-side", name: `${parichay}, Administration`, sector: "institutional", image: "/images/projects/parichay-admin-side.jpg" },
  { slug: "parichay-aerial", name: `${parichay}, Site View`, sector: "institutional", image: "/images/projects/parichay-aerial-south.jpg" },
  { slug: "sidwal-refrigeration", name: "Sidwal Refrigeration Industries", sector: "industrial", location: "Faridabad", image: "/images/projects/sidwal-refrigeration.jpg", featured: true },
  { slug: "jindal-institute", name: "Jindal Institute", sector: "institutional", location: "Bengaluru", image: "/images/projects/jindal-institute.jpg" },
  { slug: "vijaya-dairy", name: "Vijaya Dairy", sector: "industrial", location: "Hyderabad", image: "/images/projects/vijaya-dairy.jpg" },
  { slug: "gauri-infotech", name: "Gauri Infotech", sector: "corporate", location: "Sector 68, Noida", area: "2,100 / 9,340", image: "/images/projects/untitled-5.jpg" },
  { slug: "ar-airways", name: "A.R. Airways", sector: "corporate", location: "Noida", area: "7,376 / 22,567", image: "/images/projects/ar-airways-noida.jpg", featured: true },
  { slug: "bsa-college", name: "BSA College of Engineering & Technology", sector: "institutional", location: "Mathura", area: "89,031 / 82,052", image: "/images/projects/bsa-college-of-engineering.jpg", featured: true },
  { slug: "kothari-products", name: "Kothari Products", sector: "corporate", location: "Sector 4, Noida", area: "7,120", image: "/images/projects/products.jpg" },
  { slug: "satya-college", name: "Satya College of Engineering & Technology", sector: "institutional", location: "Palwal, Haryana", area: "15,360 / 42,486", image: "/images/projects/satya-college.jpg" },
  { slug: "kothari-international-school", name: "Kothari International School", sector: "interiors", location: "Sector 50, Noida", image: "/images/projects/interior-6.jpg", featured: true },
  { slug: "saamag-international", name: "Saamag International", sector: "corporate", location: "Sector 62, Noida", area: "6,240", image: "/images/projects/project-2.jpg" },
  { slug: "uflex-corporate", name: "Uflex Corporate Office", sector: "corporate", location: "Sector 4, Noida", image: "/images/projects/uflex-ltd.jpg" },
  { slug: "delhi-public-school-hapur", name: "Delhi Public School", sector: "institutional", location: "Hapur", area: "12,070 / 29,006", image: "/images/projects/delhi-public-school-hapur.jpg" },
  { slug: "pu-degree-college", name: "PU Degree College", sector: "institutional", location: "Bengaluru", area: "6,400 / 3,900", image: "/images/projects/pu-degree-college.jpg" },
  { slug: "prakash-hospital", name: "Prakash Hospital", sector: "institutional", location: "Sector 33, Noida", image: "/images/projects/prakash-hospital.jpg" },
  { slug: "udgam", name: "Udgam Educational Institution", sector: "institutional", location: "Sector 119, Greater Noida", area: "2,483 / 1,300", image: "/images/projects/udgam-educational-institution.jpg" },
  { slug: "teracom-noida", name: "Teracom", sector: "corporate", location: "Sector 126, Noida", area: "6,228", image: "/images/projects/terecom.jpg" },
  { slug: "archon-impex", name: "Archon Impex", sector: "corporate", location: "Sector 81, Noida", area: "2,460", image: "/images/projects/arcon-impex.jpg" },
  { slug: "sp-jagannath", name: "S.P. Jagannath & Sons", sector: "corporate", location: "Sector 63, Noida", area: "5,000", image: "/images/projects/other-4.jpg" },
  { slug: "softline-solutions", name: "Softline Solutions", sector: "corporate", location: "Sector 62, Noida", area: "3,750", image: "/images/projects/softlign-solutions.jpg" },
  { slug: "uflex-pouching", name: "Uflex Pouching & Tube Division", sector: "industrial", location: "Sector 60, Noida", image: "/images/projects/pouching-and-tube-division.jpg" },
  { slug: "uflex-moulding", name: "Uflex Moulding Division", sector: "industrial", location: "Sector 57, Noida", image: "/images/projects/moulding-division-sector-57.jpg" },
  { slug: "afflatus-gravures", name: "Afflatus Gravures", sector: "industrial", location: "Sector 68, Noida", area: "8,000 / 7,625", image: "/images/projects/gravuers-ltd.jpg" },
  { slug: "moon-beverages", name: "Moon Beverages", sector: "industrial", location: "Greater Noida", area: "3,370", image: "/images/projects/moon-beverages.jpg" },
  { slug: "richfield-industries", name: "Richfield Industries", sector: "industrial", location: "Neemrana, Rajasthan", area: "8,030", image: "/images/projects/other-1.jpg" },
  { slug: "marubi-transword", name: "Marubi Transword", sector: "industrial", location: "Udyog Vihar, Greater Noida", area: "4,177", image: "/images/projects/untitled-6.jpg" },
  { slug: "bimla-maru-fashions", name: "Bimla Maru Fashions", sector: "industrial", location: "Sector 63, Noida", area: "2,195", image: "/images/projects/project-3.jpg" },
  { slug: "super-house", name: "Super House", sector: "industrial", location: "Sector 65, Noida", area: "1,680", image: "/images/projects/project-4.jpg" },
  { slug: "teracom-pantnagar", name: "Teracom", sector: "industrial", location: "Pantnagar, Uttarakhand", area: "45,170", image: "/images/projects/teracom-ltd.jpg" },
  { slug: "mathura-group-housing", name: "Group Housing, Mathura", sector: "residential", location: "Mathura", image: "/images/projects/project-1.jpg" },
  { slug: "zenith-township", name: "Zenith Township Housing", sector: "hospitality", location: "Meerut", image: "/images/projects/other-2.jpg" },
  { slug: "pandey-residence", name: "Pandey Residence", sector: "interiors", location: "Sector 50, Noida", image: "/images/projects/interior-7.jpg" },
  { slug: "technico-industries", name: "Technico Industries", sector: "interiors", location: "Bawal, Gurugram", area: "2,760", image: "/images/projects/technico-industries.jpg" },
  { slug: "office-interior-1", name: "Open-plan Workplace", sector: "interiors", image: "/images/projects/interior-1.jpg" },
  { slug: "office-interior-2", name: "Boardroom", sector: "interiors", image: "/images/projects/interior-2.jpg" },
  { slug: "office-interior-3", name: "Conference Suite", sector: "interiors", image: "/images/projects/interior-3.jpg" },
  { slug: "cafe-interior", name: "Staff Café", sector: "interiors", image: "/images/projects/interior-4.jpg" },
  { slug: "atrium-interior", name: "Reception Atrium", sector: "interiors", image: "/images/projects/interior-5.jpg" },
] as Omit<Project, "id">[]).map((p) => ({ id: p.slug, ...p }));

export { register };

export const registerCount = Object.values(register).reduce((n, list) => n + list.length, 0);

export const stats = [
  { value: "20+", label: "years in practice" },
  { value: `${Math.floor(registerCount / 10) * 10}+`, label: "projects delivered" },
  { value: "10M", label: "sq ft designed and built" },
  { value: String(sectors.length), label: "sectors, from schools to factories" },
];

export const stages = [
  {
    number: "01",
    title: "Concept, planning and documentation",
    summary:
      "From site investigation and master planning to a fully coordinated set of architectural, structural and services drawings.",
    items: [
      "Site investigation",
      "Master planning",
      "Concept and preliminary design",
      "Architectural planning",
      "Structural planning",
      "Water supply, treatment and distribution",
      "Power distribution and lighting",
      "Sanitation and sewage disposal",
      "HVAC and refrigeration",
    ],
  },
  {
    number: "02",
    title: "Design management and coordination",
    summary:
      "We bring every specialist system into one design and then into one tender package, so contractors build from a single source of truth.",
    items: [
      "Interior design",
      "Fire alarm and protection",
      "Lifts, escalators and hoists",
      "Acoustics, AV and communications",
      "Kitchen, laundry and cold storage",
      "Facilities and materials handling",
      "Landscape and horticulture",
      "Selection of materials, fittings and fixtures",
      "Specifications, bid documents and bid analysis",
      "Cost estimates and project schedules",
    ],
  },
  {
    number: "03",
    title: "Project management",
    summary:
      "Owner-side supervision on site, so the building is delivered to specification, on time and without cost overruns.",
    items: [
      "Coordination of contractors and agencies",
      "Contract administration",
      "Schedule monitoring and control",
      "Quality planning, assurance and control",
      "Cost planning, budgeting and control",
      "Inspection and approval of works",
      "Certification of payments",
    ],
  },
];

export const principal: Person = {
  name: "Vijay Kachroo",
  role: "Founder & Principal Architect",
  photo: "/images/team/vijay-kachroo.jpg",
  headshot: "/images/team/vijay-kachroo-headshot.jpg",
  bio: "Vijay founded the practice, first as Archivision and then as KDC, and has led it for more than two decades. He heads the design studio and sets its standards for design, drawings and documentation. He oversees every project from concept to handover. Over twenty years he has delivered more than 10 million sq ft of institutional, industrial and residential buildings across India, and he teaches as visiting faculty at several schools of architecture.",
  credentials: [
    "M.Arch, Landscape Architecture",
    "Graduate, Indian Institute of Architects, Delhi",
    "Associate, Indian Institute of Architects",
    "Registered with the Council of Architecture",
    "Fellow, Institution of Valuers, India",
    "Member, Indian Green Building Council",
  ],
};

export const leadership: Person[] = [
  {
    name: "Shweta Kachroo",
    role: "Director, Technical Administration & Business Development",
    photo: "/images/team/shweta-kachroo.jpg",
    bio: "Runs the practice's policies, procedures and delivery schedules, with 25 years at senior administrative level.",
  },
  {
    name: "Jatinder Kaw",
    role: "Director",
    photo: "/images/team/jatinder-kaw.jpg",
    bio: "Civil engineer with 38 years of experience across civil and infrastructure projects.",
  },
  {
    name: "Prabhu Dayal",
    role: "Architect, Head of Design Studio",
    photo: "/images/team/prabhu-dayal.jpg",
    bio: "Leads detailed design, client coordination and the issue of construction drawings. Over 30 years in practice.",
  },
  {
    name: "N.J. Braroo",
    role: "Administration & Coordination",
    photo: "/images/team/nj-braroo.jpg",
    bio: "Oversees administration and coordination across the organisation, with more than 40 years of senior experience.",
  },
];

export const teams = [
  {
    name: "Architecture",
    members: ["Sanjay Kaushik", "Sourish Rao", "Shruti Tayal", "Abhishek Sharma", "Kunwar Pal Singh", "Jatin Saraswat", "Suchita"],
  },
  {
    name: "Project Management",
    members: ["Sunil Kaul", "Sumit Tickoo", "Kuldeep Kumar Singh", "M.M. Jha", "Shrawan Pandita", "Ashwani Kumar", "Jaffar Iqbal"],
  },
  {
    name: "Accounts & Administration",
    members: ["N.J. Braroo", "Lalit Negi", "Suresh Singh", "Viplove Haldar"],
  },
];

export const consultants = [
  { discipline: "Structure", name: "T.C. Structural Consultant", lead: "Yashpal Singh" },
  { discipline: "MEP", name: "Design Centre Consulting Engineer", lead: "S.K. Poddar" },
  { discipline: "Walkthroughs", name: "Mint Infotech", lead: null },
  { discipline: "Model making", name: "New Marvel Models", lead: "Brham Prakash Sharma" },
];

export const clientLogos = [
  "1-1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "12", "13", "14", "15", "16",
  "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31",
].map((n) => `/images/clients/${n}.jpg`);

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

/** Studio photography (November 2026 shoot). Paths live here so pages never hard-code them. */
const o = (n: string) => `/images/office/${n}.jpg`;
export const office = {
  designReview: { src: o("design-review"), alt: "Architects reviewing drawings at the meeting table, with a CAD plan on screen behind them" },
  teamWall: { src: o("team-wall-of-work"), alt: "The KDC team at work beneath a brick wall hung with framed project photographs" },
  wallOfWork: { src: o("wall-of-work"), alt: "Framed photographs of completed KDC buildings on the studio's brick wall" },
  boardroom: { src: o("boardroom"), alt: "Team meeting at the U-shaped table in the KDC boardroom" },
  boardroomWide: { src: o("boardroom-wide"), alt: "The KDC boardroom, with framed projects on the brick wall" },
  presentation: { src: o("presentation"), alt: "An architect presenting to colleagues in the project room" },
  presentationWide: { src: o("presentation-wide"), alt: "A design presentation in the project room, seen from the end of the table" },
  meetingRoom: { src: o("meeting-room"), alt: "Project meeting in a glass-walled room overlooking trees" },
  meetingRoomWide: { src: o("meeting-room-wide"), alt: "Full team gathered around the meeting table" },
  meetingTrio: { src: o("meeting-trio"), alt: "Three colleagues working through a project at the library table" },
  drawings: { src: o("drawings-review"), alt: "Hands marking up architectural drawings on a timber table" },
  drawings2: { src: o("drawings-review-2"), alt: "Plans and elevations spread across the table during a review" },
  studioFloor: { src: o("studio-floor"), alt: "The open studio floor with planters between the desks" },
  studioFloorWide: { src: o("studio-floor-wide"), alt: "Architects at their workstations with CAD drawings on screen" },
  workstations: { src: o("workstations"), alt: "Designers at work in the open-plan studio" },
  terrace: { src: o("terrace-team"), alt: "Colleagues talking around a table on the planted terrace" },
  terrace2: { src: o("terrace-team-2"), alt: "Team conversation on the glass-roofed terrace" },
  terrace3: { src: o("terrace-team-3"), alt: "An informal team catch-up on the terrace" },
  courtyard: { src: o("courtyard-team"), alt: "The team in the courtyard lounge" },
  courtyardWide: { src: o("courtyard-team-wide"), alt: "The courtyard pavilion with the team seated together" },
  courtyardSolo: { src: o("courtyard-solo"), alt: "An architect working on a laptop in the courtyard pavilion" },
  courtyardGarden: { src: o("courtyard-garden"), alt: "The planted courtyard pavilion at the KDC studio" },
  library: { src: o("library-room"), alt: "The library meeting room with cane chairs and a timber table" },
  library2: { src: o("library-room-2"), alt: "Bookshelves and meeting table in the library room" },
  cad: { src: o("cad-screen"), alt: "A construction drawing on the wall screen beside the studio's certificates" },
  entrance: { src: o("entrance"), alt: "The studio entrance: timber doors in a brick wall beside the KDC nameplate" },
  logoSign: { src: o("logo-sign"), alt: "KDC logo on a timber-slatted wall" },
  building: { src: o("building"), alt: "The KDC studio building at B-74, Sector 64, Noida" },
  // Second set from the same shoot (added Nov 2026).
  buildingStreet: { src: o("building-street"), alt: "The brick-and-glass KDC studio building on its tree-lined street in Sector 64, Noida" },
  buildingTall: { src: o("building-tall"), alt: "The KDC studio building rising behind a mature tree" },
  reception: { src: o("reception"), alt: "The reception desk in front of the brick KDC wall, with the client wall alongside" },
  receptionLounge: { src: o("reception-lounge"), alt: "The waiting lounge, with timber furniture and framed artwork" },
  clientWall: { src: o("client-wall"), alt: "The client wall at reception, lined with the logos of companies KDC has built for" },
  logoBrick: { src: o("logo-brick-wall"), alt: "The KDC logo on the studio's brick wall" },
  teamPhoto: { src: o("team-photo"), alt: "The whole KDC team together outside the studio entrance" },
  teamEntrance: { src: o("team-entrance"), alt: "Members of the KDC team at the studio entrance" },
  principalCabin: { src: o("principal-cabin"), alt: "Vijay Kachroo at his desk, with a plan on the screen behind him" },
  principalDesk: { src: o("principal-desk"), alt: "Vijay Kachroo working at his desk in the principal's cabin" },
  directorCabin: { src: o("director-cabin"), alt: "A director's cabin with a timber desk and botanical prints" },
  projectDesks: { src: o("project-desks"), alt: "Senior project managers at their workstations" },
  lounge: { src: o("lounge-conversation"), alt: "Colleagues gathered for a conversation in the lounge" },
  cafe: { src: o("cafe"), alt: "The team over tea at the green tables in the studio café" },
  cafeChai: { src: o("cafe-chai"), alt: "Colleagues talking over chai in the café" },
  cafeTable: { src: o("cafe-table"), alt: "A shared table in the café beneath the brick wall" },
  puja: { src: o("studio-puja"), alt: "The team gathered for a puja in the studio" },
  pujaWide: { src: o("studio-puja-wide"), alt: "The whole studio standing together during a puja" },
  pujaPrayer: { src: o("puja-prayer"), alt: "Colleagues with hands folded in prayer during the studio puja" },
} as const;

export type OfficeImage = (typeof office)[keyof typeof office];

/**
 * Starting set for the "Life at KDC" gallery on the Studio page. Managed from the admin portal
 * after launch: once saved there, the saved copy replaces this list.
 */
const g = (id: string, img: OfficeImage, caption: string, span?: GalleryImage["span"]): GalleryImage => ({
  id,
  src: img.src,
  alt: img.alt,
  caption,
  ...(span ? { span } : {}),
});

export const seedGallery: GalleryImage[] = [
  g("team-wall", office.teamWall, "The boardroom wall of finished work", "big"),
  g("drawings", office.drawings, "Marking up a drawing set"),
  g("terrace-2", office.terrace2, "On the terrace"),
  g("presentation", office.presentation, "Design presentation", "wide"),
  g("workstations", office.workstations, "The drawing floor"),
  g("client-wall", office.clientWall, "The client wall at reception", "tall"),
  g("meeting-trio", office.meetingTrio, "Working session in the library room"),
  g("cad", office.cad, "CAD review on the wall screen"),
  g("puja-wide", office.pujaWide, "The whole studio together", "wide"),
  g("project-desks", office.projectDesks, "The project management desks"),
  g("courtyard-solo", office.courtyardSolo, "Quiet work in the courtyard"),
  g("meeting-room", office.meetingRoom, "Project meeting", "wide"),
  g("director-cabin", office.directorCabin, "A director's cabin"),
  g("cafe-chai", office.cafeChai, "Chai in the café"),
  g("studio-floor", office.studioFloor, "Planted desks on the studio floor", "wide"),
  g("library-2", office.library2, "The library room"),
  g("building-tall", office.buildingTall, "B-74, Sector 64, Noida", "tall"),
  g("courtyard-wide", office.courtyardWide, "The courtyard pavilion"),
];

/**
 * Options for the "Showing <sector>" selector on the Work page and the sector pages.
 * Counts are full register totals, so both pages show the same numbers.
 */
export function sectorOptions(hrefFor: (slug: SectorSlug | null) => string) {
  return [
    { value: "", label: "All work", count: registerCount, href: hrefFor(null) },
    ...sectors.map((s) => ({ value: s.slug as string, label: s.name, count: register[s.slug].length, href: hrefFor(s.slug) })),
  ];
}
