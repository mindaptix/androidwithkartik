import { getLivePosts } from "@/lib/blog";
import { servicePages } from "@/data/services";
import { siteConfig } from "@/lib/site";

const staticRoutes = ["/", "/biography", "/skills", "/activities", "/organization", "/education", "/work", "/travels", "/blog", "/contact"];
const serviceRoutes = ["/services", ...servicePages.map((s) => `/services/${s.slug}`)];

export async function GET() {
  const posts = await getLivePosts();
  const urls = [
    ...[...staticRoutes, ...serviceRoutes].map((path) => ({ path, lastmod: undefined })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
  ];

  const body = urls
    .map(
      (u) => `
  <url>
    <loc>${siteConfig.url}${u.path}</loc>${u.lastmod ? `\n    <lastmod>${new Date(u.lastmod).toISOString()}</lastmod>` : ""}
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

