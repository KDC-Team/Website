import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PublicOnly } from "@/components/public-only";
import { RevealObserver } from "@/components/reveal";
import { company, office } from "@/content/site";
import "./globals.css";

const text = Inter_Tight({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | Architecture, Interiors & Project Management`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    images: [{ url: office.designReview.src, width: 2400, height: 1600, alt: office.designReview.alt }],
  },
  icons: { icon: "/images/brand/kdc-mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: company.legalName,
  url: company.url,
  email: company.email,
  telephone: "+91-7503123111",
  description: company.description,
  image: `${company.url}${office.buildingStreet.src}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "B-74, Sector 64",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${text.variable} ${display.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <PublicOnly>
          <Header />
        </PublicOnly>
        <main id="main">{children}</main>
        <PublicOnly>
          <Footer />
        </PublicOnly>
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
