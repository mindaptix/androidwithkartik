import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { WorkTabs } from "@/components/WorkTabs";
import { workApps } from "@/data/work";
import { getLivePosts } from "@/lib/blog";

export const metadata = pageMetadata({
  path: "/work",
  title: "Mobile App Developer Portfolio: Apps I’ve Built",
  description:
    "Mobile app portfolio of Kartik Setia: Vyn SmartVideoNotes, Winsight, Kryvo, Quotum and StalkBuyLove. Video, offline-first, travel and e-commerce apps.",
  keywords: ["Android app portfolio", "mobile app portfolio", "mobile app developer"],
});

export default async function WorkPage() {
  const posts = (await getLivePosts()).map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    readingMinutes: p.readingMinutes,
  }));

  return (
    <StoryShell from={0.32} to={0.74} skyline="bengaluru" guide="Apps, code and words — pick a tab 👇">
      <Container className="pt-10 sm:pt-14">
        <StoryCard>
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <Kicker n={1} label="My work" note="Apps · Open source · Articles" color="#34A853" />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Mobile apps I’ve <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">shipped</span>.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                From a fashion store in 2015 to video-first field apps today — plus the side projects, answers and
                notes in between.
              </p>
            </div>
            <div className="flex -space-x-3">
              {workApps
                .filter((a) => a.icon)
                .map((a, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={a.name}
                    src={a.icon}
                    alt={a.name}
                    className="h-16 w-16 rounded-2xl border-2 border-slate-900 bg-white shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-1"
                    style={{ rotate: `${[-6, 3, -2, 5][i % 4]}deg` }}
                  />
                ))}
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={["Vyn SmartVideoNotes", "Winsight", "Quotum", "StalkBuyLove", "GitHub", "Stack Overflow", "AndroidWithKartik"]} />
      </div>

      <Container className="pb-8 pt-12">
        <WorkTabs posts={posts} />
      </Container>
    </StoryShell>
  );
}
