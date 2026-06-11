import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const siteUrl = "https://peachstatepressurewashing.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Peach State Pressure Washing | Concrete Cleaning",
    template: "%s | Peach State Pressure Washing",
  },
  description:
    "Local concrete pressure washing for driveways, sidewalks, patios, and walkways in Peachtree City, Sharpsburg, Senoia, Fayetteville, Brooks, and Tyrone.",
  keywords: [
    "pressure washing Peachtree City GA",
    "pressure washing Sharpsburg GA",
    "pressure washing Senoia GA",
    "pressure washing Fayetteville GA",
    "concrete cleaning Peachtree City GA",
    "driveway pressure washing Peachtree City GA",
    "sidewalk cleaning Fayette County GA",
  ],
  openGraph: {
    title: "Peach State Pressure Washing",
    description: "Bright, professional concrete cleaning from a friendly local, college-owned team.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    images: [{ url: "/images/driveway-wide.jpg", width: 1600, height: 1200, alt: "Concrete driveway before and after professional pressure washing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peach State Pressure Washing",
    description: "Professional concrete pressure washing in southern Metro Atlanta.",
    images: ["/images/driveway-wide.jpg"],
  },
  robots: { index: true, follow: true },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Peach State Pressure Washing",
  description: "College-owned concrete pressure washing business serving southern Metro Atlanta.",
  telephone: "+1-703-687-7551",
  url: siteUrl,
  image: `${siteUrl}/images/driveway-wide.jpg`,
  areaServed: ["Peachtree City", "Sharpsburg", "Senoia", "Fayetteville", "Brooks", "Tyrone"].map((name) => ({
    "@type": "City",
    name,
  })),
  serviceType: ["Driveway pressure washing", "Sidewalk pressure washing", "Patio pressure washing", "Concrete cleaning"],
  priceRange: "$$",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <SpeedInsights />
      </body>
    </html>
  );
}
