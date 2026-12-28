import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const PERSON_ID = `${siteConfig.url}/#kartik`;

/** Title, description, canonical URL and share tags for one page. */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  absoluteTitle = false,
  publishedTime,
  image = "/opengraph-image",
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  /** Use the title as is, without the site name after it. */
  absoluteTitle?: boolean;
  /** Set for articles. */
  publishedTime?: string;
  /** Share image, 1200x630. */
  image?: string;
}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  const shared = { title, description, url: path, siteName: siteConfig.name, images };
  // Google cuts titles at about 60 characters, so the site name is only added when it fits.
  const fits = `${title} — ${siteConfig.name}`.length <= 62;
  return {
    title: absoluteTitle || !fits ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: path, types: { "application/rss+xml": "/rss.xml" } },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, authors: [`${siteConfig.url}/biography`] }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  );
}
