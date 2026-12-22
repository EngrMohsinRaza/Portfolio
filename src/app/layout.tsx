import type { Metadata } from "next";
import { siteConfig as site } from "@/data/site";
import "./globals.css";

const title = site.name + " — " + site.title;
export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title,
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og-image.png"],
  },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  image: site.siteUrl + "/mohsin-raza.webp",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of the Punjab",
  },
  description: site.description,
  url: site.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dammam",
    addressCountry: "SA",
  },
  sameAs: site.socials.map((s) => s.url).filter(Boolean),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
