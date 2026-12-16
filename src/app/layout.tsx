import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnnouncementTicker } from "@/components/AnnouncementTicker";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { contentRepository } from "@/lib/content/repository";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const site = contentRepository.getSiteInfo();

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Peñalolén, Santiago`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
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
    <html lang="es" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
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
