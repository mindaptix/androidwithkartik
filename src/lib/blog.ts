import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { cacheLife } from "next/cache";

export type BlogFrontmatter = {
  title: string;
  /** Shorter title for search results, when the title is over about 60 characters. */
  seoTitle?: string;
  description: string;
  /** ISO date. A future date (with time and offset) schedules the post: it goes live by itself, no deploy needed. */
  date: string;
  tags?: string[];
  published?: boolean;
  /** Original article on Medium, if it was first published there. */
  medium?: string;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  /** /blog/<slug>/cover.jpg when that file exists in public. */
  cover?: string;
  readingMinutes: number;
};

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function findCover(slug: string) {
  const src = `/blog/${slug}/cover.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", src)) ? src : undefined;
}

function getMdxFiles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

/** Every publishable post, including ones scheduled for later. Pages should use getLivePosts(). */
function getAllPosts(): BlogPost[] {
  const files = getMdxFiles();
  const posts = files
    .map((file) => {
      const slug = file.replace(/\.(md|mdx)$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);

      const fm = data as Partial<BlogFrontmatter>;
      const rt = readingTime(content);

      const published = fm.published ?? true;
      if (!published) return null;

      return {
        slug,
        cover: findCover(slug),
        title: fm.title ?? slug,
        description: fm.description ?? "",
        date: fm.date ?? new Date().toISOString(),
        tags: fm.tags ?? [],
        published,
        ...(fm.seoTitle ? { seoTitle: fm.seoTitle } : {}),
        ...(fm.medium ? { medium: fm.medium } : {}),
        readingMinutes: Math.max(1, Math.round(rt.minutes)),
      } satisfies BlogPost;
    })
    .filter(Boolean) as BlogPost[];

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

function isLive(date: string) {
  return new Date(date).getTime() <= Date.now();
}

/** Posts whose date has arrived. Rechecked every few minutes so scheduled posts appear on time. */
export async function getLivePosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 1800 });
  return getAllPosts().filter((p) => isLive(p.date));
}

/** The post, or null when it doesn't exist, is a draft, or isn't due yet. */
export async function getLivePost(slug: string): Promise<{ frontmatter: BlogPost; body: string } | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 1800 });
  if (!getAllPosts().some((p) => p.slug === slug && isLive(p.date))) return null;
  return getRawPostBySlug(slug);
}

export function formatPostDate(date: string, month: "short" | "long" = "short") {
  return new Date(date).toLocaleDateString("en-GB", {
    year: "numeric",
    month,
    day: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

function getRawPostBySlug(slug: string): { frontmatter: BlogPost; body: string } {
  const candidates = [
    path.join(CONTENT_DIR, `${slug}.mdx`),
    path.join(CONTENT_DIR, `${slug}.md`),
  ];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) {
    throw new Error(`Post not found: ${slug}`);
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const fm = data as Partial<BlogFrontmatter>;
  const rt = readingTime(content);
  const frontmatter: BlogPost = {
    slug,
    cover: findCover(slug),
    title: fm.title ?? slug,
    description: fm.description ?? "",
    date: fm.date ?? new Date().toISOString(),
    tags: fm.tags ?? [],
    published: fm.published ?? true,
    ...(fm.seoTitle ? { seoTitle: fm.seoTitle } : {}),
    ...(fm.medium ? { medium: fm.medium } : {}),
    readingMinutes: Math.max(1, Math.round(rt.minutes)),
  };

  if (!frontmatter.published) {
    throw new Error(`Post not published: ${slug}`);
  }

  return { frontmatter, body: content };
}

