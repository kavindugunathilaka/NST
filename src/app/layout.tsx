import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/lib/jsonld";
import { site } from "@/lib/data";
import "./globals.css";

const display = Archivo({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800"] });
const text = Inter({ variable: "--font-text", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Rent a Car in Sri Lanka | Self-Drive & With Driver | NS Travel & Tourism", template: "%s | NS Travel & Tourism" },
  description: "Rent a car, van, bike, three-wheeler, bus or wedding car anywhere in Sri Lanka. Self-drive or with driver, clear daily rates, WhatsApp booking, airport transfers and group tours.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_LK", siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "AutoRental", name: site.name, url: site.url,
          parentOrganization: { "@type": "Organization", name: site.parent },
          areaServed: { "@type": "Country", name: "Sri Lanka" },
          telephone: "+" + site.whatsapp, priceRange: "LKR 2,500 – 45,000 per day",
          openingHours: "Mo-Su 07:00-21:00",
        }} />
      </body>
    </html>
  );
}
