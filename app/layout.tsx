import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";
import { SITE_URL, person, keywords, experience, skills, education } from "@/data/cv";

const title = `${person.name} | ${person.role} Angular, Ionic y Next.js`;
const description =
  "Desarrollador Fullstack Senior en España con 6+ años en Angular, Ionic, Capacitor, Next.js y Spring Boot. Apps para Baxter, Banco Davivienda (1M+ usuarios), Ford y Abbott. Disponible para remoto o híbrido.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${person.name}` },
  description,
  keywords,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: SITE_URL,
    siteName: person.name,
    title,
    description,
    firstName: "Julián",
    lastName: "Briseño",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${person.name}, ${person.role}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = { themeColor: "#0C1628", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  inLanguage: "es",
  mainEntity: {
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    description,
    image: `${SITE_URL}${person.photo}`,
    email: `mailto:${person.email}`,
    telephone: person.phone,
    url: SITE_URL,
    sameAs: [person.github],
    address: { "@type": "PostalAddress", addressCountry: "ES" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsLanguage: ["es", "en"],
    knowsAbout: skills.flatMap((s) => s.items).slice(0, 30),
    worksFor: experience.slice(0, 1).map((j) => ({ "@type": "Organization", name: j.company })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
