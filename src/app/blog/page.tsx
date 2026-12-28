import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { formatPostDate, getLivePosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Android Development Blog: Kotlin, Compose & App Guides",
  description:
    "A new Android article every day: Kotlin, Jetpack Compose, app performance, Play Store releases, and practical guides to planning and hiring for mobile app development.",
  keywords: ["Android development blog", "Kotlin tutorials", "Jetpack Compose tutorials", "mobile app development guides"],
});

const ACCENTS = ["#34A853", "#4285F4", "#EA4335", "#F9AB00"];

const feeds = [
  { label: "RSS feed", sub: "Every new post, in your reader", href: "/rss.xml", icon: "rss", color: "#F48024" },
  { label: "@androidwithkartik", sub: "Android tips on Instagram", href: siteConfig.links.instagramPro, icon: "instagram", color: "#E4405F" },
  { label: "Medium", sub: "@kartiksetia — articles", href: siteConfig.links.medium, icon: "medium", color: "#000000" },
  { label: "YouTube", sub: "Travel vlogs", href: siteConfig.links.youtube, icon: "youtube", color: "#FF0000" },
];

export default async function BlogIndexPage() {
  const posts = await getLivePosts();

  return (
    <StoryShell from={0.55} to={0.9} skyline="london" guide="Grab a chai, pick a post ☕">
      <Container className="pt-10 sm:pt-14">
        <StoryCard>
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <Kicker n={1} label="Blog" note={`${posts.length} posts`} color="#4285F4" />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Android development <span className="font-serif text-[1.1em] font-normal italic text-[#4285F4]">blog</span>.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Kotlin, Jetpack Compose, performance, Play Store releases and mobile app development guides, with a new article every day. Some were first published on Medium.
              </p>
            </div>

            {/* Get latest feed */}
            <div className="rounded-3xl border-2 border-slate-900 bg-white p-5 shadow-[5px_5px_0_#0f172a]">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">Get the latest feed</p>
              <div className="mt-3 space-y-2">
                {feeds.map((f) => (
                  <a
                    key={f.label}
                    href={f.href}
                    {...(f.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 transition-colors hover:border-slate-900"
                  >
                    {f.icon === "medium" ? (
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black font-serif text-sm font-bold text-white">M</span>
                    ) : f.icon === "rss" ? (
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white" style={{ background: f.color }}>
                        ⦿
                      </span>
                    ) : (
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200">
                        <Image src={`/logos/social/${f.icon}.svg`} alt="" width={20} height={20} unoptimized />
                      </span>
                    )}
                    <span>
                      <span className="block text-sm font-bold text-slate-900">{f.label}</span>
                      <span className="block text-xs text-slate-500">{f.sub}</span>
                    </span>
                    <span className="ml-auto text-sm font-bold" style={{ color: f.color }}>
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={["Android", "Kotlin", "Compose", "Performance", "Droidcon", "Travel", "Notes"]} />
      </div>

      <Container className="pb-8 pt-12">
        {posts.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => {
              const c = ACCENTS[i % ACCENTS.length];
              return (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="activity-in group relative flex flex-col overflow-hidden rounded-[28px] border border-white/60 bg-white/90 text-slate-900 shadow-[0_24px_60px_rgba(15,20,50,0.25)] backdrop-blur-md transition-transform hover:-translate-y-1"
                >
                  {p.cover ? (
                    <Image
                      src={p.cover}
                      alt=""
                      width={1200}
                      height={630}
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  ) : (
                  <div
                    className="relative h-28 overflow-hidden"
                    style={{ background: `radial-gradient(circle at 20% 30%, ${c}55, transparent 60%), radial-gradient(circle at 90% 90%, ${ACCENTS[(i + 1) % 4]}40, transparent 60%), #f8fafc` }}
                  >
                    <span className="absolute bottom-2 right-4 font-serif text-7xl italic leading-none text-slate-900/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs font-semibold text-slate-500">
                      {formatPostDate(p.date)} ·{" "}
                      {p.readingMinutes} min
                      {p.medium ? (
                        <span className="ml-2 rounded-full bg-black px-2 py-0.5 font-sans text-[10px] font-bold text-white">Medium</span>
                      ) : null}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold">{p.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.description}</p>
                    {p.tags?.length ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                            #{t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <p className="mt-auto pt-5 text-sm font-bold transition-transform group-hover:translate-x-1" style={{ color: c }}>
                      Read →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <StoryCard>
            <p className="text-slate-600">No posts yet — they’re on the way.</p>
          </StoryCard>
        )}
      </Container>
    </StoryShell>
  );
}
