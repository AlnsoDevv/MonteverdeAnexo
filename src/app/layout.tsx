import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { contentRepository } from "@/lib/content/repository";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const site = contentRepository.getSiteInfo();

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://web.colegiomonteverde.cl";

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: site.name,
  alternateName: site.foundation,
  url: siteUrl,
  logo: `${siteUrl}/images/escudo-monteverde.jpg`,
  image: `${siteUrl}/images/Entrada.jpeg`,
  description: site.description,
  email: site.generalEmail,
  telephone: "+56 2 2278 0758",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tagua Tagua 7575",
    addressLocality: "Peñalolén",
    addressRegion: "Región Metropolitana",
    addressCountry: "CL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "17:30",
    },
  ],
  sameAs: [site.instagramUrl],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${site.name} | Peñalolén, Santiago`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    title: `${site.name} | Peñalolén, Santiago`,
    description: site.description,
    images: [
      {
        url: "/images/Entrada.jpeg",
        width: 1200,
        height: 630,
        alt: "Fachada oficial del Colegio Monteverde en Peñalolén",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Peñalolén, Santiago`,
    description: site.description,
    images: ["/images/Entrada.jpeg"],
  },
  icons: {
    icon: [{ url: "/api/favicon?v=2", type: "image/svg+xml" }],
    shortcut: "/api/favicon?v=2",
    apple: "/images/escudo-monteverde.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const announcements = contentRepository.getAnnouncements();

  return (
    <html lang="es" className={poppins.variable}>
      <body className="flex min-h-screen flex-col font-sans font-medium">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schoolJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido principal
        </a>
        <AnnouncementTicker items={announcements} />
        <Header />
        <main id="contenido-principal" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
