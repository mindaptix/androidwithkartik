import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TopStrip } from "@/components/TopStrip";
import { TravelFlags } from "@/components/TravelFlags";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { PERSON_ID } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { profile } from "@/data/profile";

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AndroidWithKartik",
    "Android With Kartik",
    "Kartik Setia",
    "Hire Mobile App Developer",
    "Senior Mobile App Developer",
    "Kotlin Developer",
    "Jetpack Compose Developer",
    "Mobile App Developer in London",
    "Mobile App Developer in UK",
    "Mobile App Developer in USA",
    "Remote Mobile App Developer",
    "Mobile App Developer in India",
    "Mobile App Developer",
    "Mobile App Development Services",
    "Android App Development Services",
    "Hire Android Developer",
  ],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    siteName: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

function jsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    url: siteConfig.url,
    image: `${siteConfig.url}/kartik-setia.png`,
    name: profile.name,
    jobTitle: profile.headlineRole,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
    },
    sameAs: [profile.links.linkedin, profile.links.github, profile.links.stackoverflow].filter(
      Boolean,
    ),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: "Android With Kartik",
    url: siteConfig.url,
    publisher: { "@id": PERSON_ID },
  };

  return [person, website];
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        <TopStrip />
        <SiteHeader />
        <TravelFlags />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
