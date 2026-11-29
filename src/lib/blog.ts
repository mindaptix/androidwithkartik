import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string; // ISO
  tags?: string[];
  published?: boolean;
  /** Original article on Medium, if it was first published there. */
  medium?: string;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  readingMinutes: number;
};

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function getMdxFiles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

export function getAllPosts(): BlogPost[] {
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
        title: fm.title ?? slug,
        description: fm.description ?? "",
        date: fm.date ?? new Date().toISOString(),
        tags: fm.tags ?? [],
        published,
        ...(fm.medium ? { medium: fm.medium } : {}),
        readingMinutes: Math.max(1, Math.round(rt.minutes)),
      } satisfies BlogPost;
    })
    .filter(Boolean) as BlogPost[];

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getPostSlugs() {
  return getAllPosts().map((p) => p.slug);
}

export function getRawPostBySlug(slug: string): { frontmatter: BlogPost; body: string } {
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
    title: fm.title ?? slug,
    description: fm.description ?? "",
    date: fm.date ?? new Date().toISOString(),
    tags: fm.tags ?? [],
    published: fm.published ?? true,
    ...(fm.medium ? { medium: fm.medium } : {}),
    readingMinutes: Math.max(1, Math.round(rt.minutes)),
  };

  if (!frontmatter.published) {
    throw new Error(`Post not published: ${slug}`);
  }

  return { frontmatter, body: content };
}

