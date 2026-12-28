import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import {
  orbitLogos,
  skillGroups,
  type Skill,
  type SkillGroup,
} from "@/data/skills";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  path: "/skills",
  title: "Mobile App Developer Skills: Kotlin, Android & iOS",
  description:
    "The mobile app development skills of Kartik Setia: Kotlin, Java, Jetpack Compose, Kotlin Multiplatform, CameraX, Room, Swift/iOS, React and Next.js.",
  keywords: ["mobile app developer skills", "Kotlin developer", "Jetpack Compose developer", "Kotlin Multiplatform developer"],
});

// Google-ish accents per group so the cards match the home page palette.
const GROUP_COLOR: Record<string, string> = {
  languages: "#34A853",
  frameworks: "#4285F4",
  databases: "#F9AB00",
  tools: "#EA4335",
  others: "#9b5cf6",
};

function Orbit({
  logos,
  radius,
  size,
  reverse,
}: {
  logos: string[];
  radius: number;
  size: number;
  reverse?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "orbit-ring absolute inset-0",
        reverse && "orbit-ring-reverse",
      )}
      style={{ ["--r" as string]: `${radius}px` }}
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-slate-300"
        style={{ width: radius * 2, height: radius * 2 }}
      />
      {logos.map((src, i) => (
        <div
          key={src}
          className="orbit-item absolute left-1/2 top-1/2"
          style={{ ["--a" as string]: `${(360 / logos.length) * i}deg` }}
        >
          <div className="orbit-upright -translate-x-1/2 -translate-y-1/2">
            <span
              className="flex items-center justify-center rounded-2xl border-2 border-slate-900 bg-white shadow-[3px_3px_0_#0f172a]"
              style={{ width: size, height: size }}
            >
              <Image
                src={src}
                alt=""
                width={size * 0.6}
                height={size * 0.6}
                unoptimized
              />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillChip({ s, color }: { s: Skill; color: string }) {
  return (
    <li className="group/chip relative flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-900 hover:shadow-[3px_3px_0_#0f172a]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 ring-1 ring-slate-200 transition-transform group-hover/chip:-rotate-6 group-hover/chip:scale-110">
        {s.logo ? (
          <Image src={s.logo} alt="" width={26} height={26} unoptimized />
        ) : (
          <span className="text-xl leading-none">{s.emoji}</span>
        )}
      </span>
      <span className="min-w-0 text-[15px] font-semibold text-slate-800">
        {s.name}
      </span>
      {s.badge ? (
        <span
          className="ml-auto rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-white"
          style={{ background: color }}
        >
          {s.badge}
        </span>
      ) : null}
    </li>
  );
}

function GroupCard({
  g,
  index,
  className,
}: {
  g: SkillGroup;
  index: number;
  className?: string;
}) {
  const color = GROUP_COLOR[g.id] ?? "#34A853";
  const [lead, ...rest] = g.title.split(" ");
  return (
    <StoryCard className={cn("h-full", className)}>
      <Kicker
        n={index + 1}
        label={`${g.skills.length} skills`}
        note={g.blurb}
        color={color}
      />
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {rest.length ? (
          <>
            {lead}{" "}
            <span
              className="font-serif text-[1.1em] font-normal italic"
              style={{ color }}
            >
              {rest.join(" ")}
            </span>
          </>
        ) : (
          <span
            className="font-serif text-[1.1em] font-normal italic"
            style={{ color }}
          >
            {lead}
          </span>
        )}
      </h2>
      <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {g.skills.map((s) => (
          <SkillChip key={s.name} s={s} color={color} />
        ))}
      </ul>
    </StoryCard>
  );
}

export default function SkillsPage() {
  const [languages, frameworks, databases, tools, others] = skillGroups;
  return (
    <StoryShell
      from={0.22}
      to={0.6}
      skyline="towers"
      guide="Kotlin by day, curious by night. Here’s the toolbox 🧰"
    >
      <Container className="pt-10 sm:pt-14">
        {/* ---------- Header with orbiting logos ---------- */}
        <StoryCard className="overflow-hidden">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-5">
              <Kicker
                n={0}
                label="My skills"
                note="Languages · Frameworks · People"
                color="#34A853"
              />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Mobile app developer,{" "}
                <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">
                  curious
                </span>{" "}
                everywhere.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Kotlin and Compose by day, with Swift, Next.js, React and Python
                whenever a product needs them — plus the people skills that turn
                code into shipped products.
              </p>
              <div className="flex flex-wrap gap-2">
                {skillGroups.map((g) => (
                  <a
                    key={g.id}
                    href={`#${g.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: GROUP_COLOR[g.id] }}
                    />
                    {g.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              {/* scaled down on phones so the outer ring stays inside the card */}
              <div className="absolute inset-0 scale-[0.64] sm:scale-100">
                <Orbit
                  logos={orbitLogos.outer}
                  radius={190}
                  size={52}
                  reverse
                />
                <Orbit logos={orbitLogos.inner} radius={118} size={48} />
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(52,168,83,0.35),transparent_65%)] blur-2xl" />
                  <Image
                    src="/brand/awk-mark.png"
                    alt="Kartik Setia"
                    fill
                    sizes="160px"
                    className="relative object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip
          words={[
            "Java",
            "Kotlin Multiplatform",
            "Compose",
            "Swift",
            "Next.js",
            "React",
            "Python",
            "Room",
            "Git",
          ]}
        />
      </div>

      {/* ---------- Bento grid of skill groups ---------- */}
      <Container className="pb-8 pt-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <div id="languages" className="scroll-mt-28 lg:col-span-2">
            <GroupCard g={languages} index={0} />
          </div>
          <div id="frameworks" className="scroll-mt-28">
            <GroupCard
              g={frameworks}
              index={1}
              className="[&_ul]:sm:grid-cols-1"
            />
          </div>
          <div id="databases" className="scroll-mt-28 lg:col-span-2">
            <GroupCard
              g={databases}
              index={2}
              className="[&_ul]:lg:grid-cols-3"
            />
          </div>
          <div id="tools" className="scroll-mt-28">
            <GroupCard g={tools} index={3} className="[&_ul]:sm:grid-cols-1" />
          </div>
          <div id="others" className="scroll-mt-28 lg:col-span-3">
            <GroupCard g={others} index={4} className="[&_ul]:lg:grid-cols-4" />
          </div>
        </div>
      </Container>
    </StoryShell>
  );
}
