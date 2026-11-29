import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import Link from "next/link";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard } from "@/components/journey/StoryUI";
import { getAllPosts, getRawPostBySlug } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const instant = false;

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const { frontmatter } = getRawPostBySlug(slug);
    return {
      title: frontmatter.title,
      description: frontmatter.description,
      alternates: {
        canonical: `/blog/${slug}`,
      },
      openGraph: {
        type: "article",
        url: `${siteConfig.url}/blog/${slug}`,
        title: frontmatter.title,
        description: frontmatter.description,
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post: ReturnType<typeof getRawPostBySlug>;
  try {
    post = getRawPostBySlug(slug);
  } catch {
    notFound();
  }

  const { content } = await compileMDX({
    source: post.body,
    options: {
      parseFrontmatter: false,
    },
  });

  return (
    <StoryShell from={0.6} to={0.95} skyline="london" guide="Happy reading! 📖">
      <Container className="max-w-3xl pb-8 pt-10 sm:pt-14">
        <StoryCard>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Kicker n={1} label="Blog" note={`${post.frontmatter.readingMinutes} min read`} color="#4285F4" />
            <Link
              href="/blog"
              className="rounded-full border-2 border-slate-900 bg-white px-4 py-1.5 text-sm font-bold text-slate-900 shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-0.5"
            >
              ← All posts
            </Link>
          </div>
          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {post.frontmatter.title}
          </h1>
          <p className="mt-2 font-mono text-xs font-semibold text-slate-500">
            {new Date(post.frontmatter.date).toLocaleDateString("en-GB", {
              year: "numeric",
              month: "long",
              day: "2-digit",
            })}
          </p>
          {post.frontmatter.medium ? (
            <a
              href={post.frontmatter.medium}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-white py-1 pl-1 pr-4 text-sm font-bold text-slate-900 shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-0.5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black font-serif text-sm font-bold text-white">M</span>
              Originally published on Medium ↗
            </a>
          ) : null}
          <div className="prose prose-slate mt-8 max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-a:font-semibold prose-a:text-[#188038] prose-code:text-[#188038] prose-pre:rounded-2xl prose-pre:bg-slate-900">
            {content}
          </div>
          {post.frontmatter.medium ? (
            <p className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              This post first appeared on Medium.{" "}
              <a href={post.frontmatter.medium} target="_blank" rel="noreferrer" className="font-bold text-[#188038] hover:underline">
                Read it there and leave a clap ↗
              </a>
            </p>
          ) : null}
        </StoryCard>
      </Container>
    </StoryShell>
  );
}

