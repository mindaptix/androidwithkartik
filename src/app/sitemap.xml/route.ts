import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

const staticRoutes = ["/", "/biography", "/skills", "/activities", "/organization", "/education", "/work", "/travels", "/blog", "/contact"];

export async function GET() {
  const posts = getAllPosts();
  const urls = [
    ...staticRoutes.map((path) => ({ path, lastmod: new Date().toISOString() })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
  ];

  const body = urls
    .map(
      (u) => `
  <url>
    <loc>${siteConfig.url}${u.path}</loc>
    <lastmod>${new Date(u.lastmod).toISOString()}</lastmod>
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

