import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard } from "@/components/journey/StoryUI";
import { formatPostDate, getLivePost, getLivePosts } from "@/lib/blog";
import { breadcrumbLd, JsonLd, pageMetadata, PERSON_ID } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const instant = false;

export async function generateStaticParams() {
  return (await getLivePosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getLivePost(slug);
  if (!post) return {};
  const { title, seoTitle, description, tags, date, cover } = post.frontmatter;
  return pageMetadata({ path: `/blog/${slug}`, title: seoTitle ?? title, absoluteTitle: true, description, keywords: tags, publishedTime: date, image: cover });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await getLivePost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${slug}`;
  const tags = post.frontmatter.tags ?? [];
  const shared = (p: { tags?: string[] }) => (p.tags ?? []).filter((t) => t !== "android" && tags.includes(t)).length;
  const related = (await getLivePosts())
    .filter((p) => p.slug !== slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 3);

  const { content } = await compileMDX({
    source: post.body,
    options: {
      parseFrontmatter: false,
    },
  });

  return (
    <StoryShell from={0.6} to={0.95} skyline="london" guide="Happy reading! 📖">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.frontmatter.title,
            description: post.frontmatter.description,
            datePublished: post.frontmatter.date,
            image: `${siteConfig.url}${post.frontmatter.cover ?? "/opengraph-image"}`,
            keywords: tags.join(", "),
            mainEntityOfPage: url,
            author: { "@type": "Person", "@id": PERSON_ID, name: "Kartik Setia", url: `${siteConfig.url}/biography` },
          },
          breadcrumbLd([
            { name: "Blog", path: "/blog" },
            { name: post.frontmatter.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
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
            By{" "}
            <Link href="/biography" className="underline underline-offset-2">
              Kartik Setia
            </Link>{" "}
            · <time dateTime={post.frontmatter.date}>{formatPostDate(post.frontmatter.date, "long")}</time>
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
          {post.frontmatter.cover ? (
            <Image
              src={post.frontmatter.cover}
              alt={`${post.frontmatter.title} (cover image)`}
              width={1200}
              height={630}
              priority
              sizes="(min-width: 768px) 704px, 100vw"
              className="mt-6 h-auto w-full rounded-2xl border-2 border-slate-900"
            />
          ) : null}
          <div className="prose prose-img:h-auto prose-img:w-full prose-img:rounded-2xl prose-img:border prose-img:border-slate-200 prose-slate mt-8 max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-a:font-semibold prose-a:text-[#188038] prose-code:text-[#188038] prose-pre:rounded-2xl prose-pre:bg-slate-900 [&_pre_code]:text-slate-100">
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
          <div className="mt-10 rounded-3xl border-2 border-slate-900 bg-[#e6f4ea] p-6 shadow-[5px_5px_0_#0f172a]">
            <p className="font-display text-xl font-bold">Need help with an Android app?</p>
            <p className="mt-1 text-sm text-slate-600">
              I build, modernise and speed up Android apps in Kotlin and Jetpack Compose.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold text-[#188038]">
              <Link href="/services" className="hover:underline">Mobile app development services →</Link>
              <Link href="/contact" className="hover:underline">Tell me about your project →</Link>
            </div>
          </div>
          {related.length ? (
            <nav aria-label="Related articles" className="mt-10">
              <h2 className="font-display text-xl font-bold">Keep reading</h2>
              <ul className="mt-3 space-y-2">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="font-semibold text-[#188038] hover:underline">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </StoryCard>
      </Container>
    </StoryShell>
  );
}

