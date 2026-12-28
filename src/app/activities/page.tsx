import { pageMetadata } from "@/lib/seo";
import { ActivityTimeline } from "@/components/ActivityTimeline";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { LanyardWall } from "@/components/LanyardWall";
import { activities, activityTypes } from "@/data/activities";

export const metadata = pageMetadata({
  path: "/activities",
  title: "Android Speaker: Talks, Droidcon & Hackathon Juries",
  description:
    "Talks, hackathon juries and Android community work by Kartik Setia: Droidcon organising team since 2019, GenAI Conclave, InnoSprint 2.0 and DevFest Chandigarh.",
  keywords: ["Android speaker", "Droidcon speaker", "hackathon judge India"],
});

export default function ActivitiesPage() {
  const count = (t: keyof typeof activityTypes) => activities.filter((a) => a.type === t).length;
  const stats = [
    { value: count("speaker"), label: "talks", emoji: "🎤", color: activityTypes.speaker.color },
    { value: count("judge"), label: "hackathon jury", emoji: "⚖️", color: activityTypes.judge.color },
    { value: activities.filter((a) => a.type === "conference").length, label: "conferences", emoji: "🎟️", color: "#34A853" },
    { value: "2019", label: "on the Droidcon team since", emoji: "🎪", color: "#F9AB00" },
  ];

  return (
    <StoryShell from={0.5} to={0.97} skyline="stage" guide="Mic, jury or notebook — here’s where Kartik shows up 🎤">
      <Container className="pt-10 sm:pt-14">
        {/* ---------- Header ---------- */}
        <StoryCard>
          <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5">
              <Kicker n={1} label="My activities" note="Talks · Juries · Community" color="#EA4335" />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Android talks, juries &amp;{" "}
                <span className="font-serif text-[1.1em] font-normal italic text-[#EA4335]">community</span>.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Where I’ve been on the mic, on the jury, or in the audience taking notes — and the things I do to give
                back to the Android community.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="activity-stat relative overflow-hidden rounded-2xl border-2 border-slate-900 bg-white p-4 shadow-[4px_4px_0_#0f172a]"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: s.color }} />
                  <p className="text-2xl">{s.emoji}</p>
                  <p className="mt-2 font-display text-3xl font-bold" style={{ color: s.color }}>
                    {s.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip
          words={["Speaker", "Judge", "Droidcon Berlin", "PromptWars", "GenAI Conclave", "InnoSprint", "Droidcon India", "Droidcon London", "Google Developer Days", "SUEZ", "IRC League", "Stack Overflow"]}
        />
      </div>

      {/* ---------- Lanyard wall ---------- */}
      <Container className="pt-14">
        <StoryCard>
          <Kicker n={2} label="The lanyard wall" note="Badges kept since 2017" color="#34A853" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            Every badge is a <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">story</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600">Hover or tap a badge to see where it’s from.</p>
          <LanyardWall />
        </StoryCard>
      </Container>

      {/* ---------- Timeline on the sky ---------- */}
      <Container className="pb-8 pt-14">
        <ActivityTimeline items={activities} />
      </Container>
    </StoryShell>
  );
}
