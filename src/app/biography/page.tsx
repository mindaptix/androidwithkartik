import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { TechLogo } from "@/components/TechLogo";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/biography",
  title: "Kartik Setia: Senior Android Developer Biography",
  description:
    "Kartik Setia is a Senior Android Developer in India with 10+ years in Kotlin, Java and Jetpack Compose. Engineer at Vyntelligence, conference speaker and hackathon judge.",
  keywords: ["Kartik Setia", "Senior Android Developer India", "Android developer biography"],
});

const chips = [
  "💻 Senior Android Engineer",
  "🤖 Android",
  "💜 Kotlin",
  "🧩 Jetpack Compose",
  "🎪 Droidcon organising team",
  "🎤 Speaker",
  "⚖️ Hackathon judge",
  "🏅 Google certified",
  "✈️ 10 countries",
  "🎥 Travel vlogger",
  "🤲 Volunteer",
  "🛠️ Builds his own products",
  "🇮🇳 From Fazilka, Punjab",
];

const socials = [
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: "linkedin" },
  { label: "GitHub", href: siteConfig.links.github, icon: "github-dark" },
  { label: "Stack Overflow", href: siteConfig.links.stackoverflow, icon: "stackoverflow" },
  { label: "Instagram", href: siteConfig.links.instagram, icon: "instagram" },
  { label: "AndroidWithKartik on Instagram", href: siteConfig.links.instagramPro, icon: "instagram" },
  { label: "YouTube", href: siteConfig.links.youtube, icon: "youtube" },
];

const facts = [
  { value: "10+", label: "years of Android", color: "#34A853" },
  { value: "3", label: "languages spoken", color: "#4285F4" },
  { value: "10", label: "countries", color: "#EA4335" },
  { value: "8", label: "Droidcons", color: "#F9AB00" },
];

const channels = [
  {
    title: "@androidwithkartik",
    kind: "Instagram · Android",
    text: "Android tips, Kotlin and Compose cheat-sheets, and notes from Droidcons.",
    href: siteConfig.links.instagramPro,
    icon: "instagram",
    accent: "#34A853",
  },
  {
    title: "@iamkartiksetia",
    kind: "Instagram · Personal",
    text: "Life beyond the IDE — people, places and the moments in between.",
    href: siteConfig.links.instagram,
    icon: "instagram",
    accent: "#E4405F",
  },
  {
    title: "@iamkartiksetia",
    kind: "YouTube · Travel",
    text: "Travel vlogs from the road — Europe, South-East Asia and the hills of India.",
    href: siteConfig.links.youtube,
    icon: "youtube",
    accent: "#FF0000",
  },
];

function SocialIcon({ name, size = 18 }: { name: string; size?: number }) {
  return <Image src={`/logos/social/${name}.svg`} alt="" width={size} height={size} unoptimized />;
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="font-semibold text-[#188038] underline decoration-[#188038]/30 underline-offset-4 hover:decoration-[#188038]"
    >
      {children}
    </a>
  );
}

export default function BiographyPage() {
  return (
    <StoryShell from={0.02} to={0.42} skyline="gurgaon" guide="This is Kartik’s story in a nutshell. Scroll on ↓">
      {/* ---------- Hero on the night sky ---------- */}
      <section className="relative px-4 pb-16 pt-12 text-center sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="relative h-40 w-40 sm:h-48 sm:w-48">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(126,232,176,0.5),transparent_65%)] blur-2xl" />
            <Image src="/brand/awk-mark.png" alt="Kartik Setia" fill priority sizes="192px" className="relative object-contain" />
          </div>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-900">
            <span className="live-dot" aria-hidden /> Biography
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl">
            {profile.name}
            <span className="mt-3 block text-2xl font-semibold tracking-normal text-white/80 sm:text-3xl">
              Senior Android Developer
            </span>
          </h1>
          <p className="mt-3 font-serif text-2xl italic text-[#7ee8b0] sm:text-3xl">Android, with heart.</p>

          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {chips.map((c) => (
              <li key={c} className="rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-slate-800 shadow-sm">
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                aria-label={s.label}
                title={s.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-900 bg-white shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-1"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <WordStrip words={["Kotlin", "Compose", "Speaker", "Hackathon judge", "Droidcon", "Traveller", "AndroidWithKartik", "Gurgaon", "London"]} />

      <Container className="space-y-8 pb-8 pt-14">
        {/* ---------- Biography ---------- */}
        <StoryCard>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <Kicker n={1} label="Biography" note="Since 2015" color="#34A853" />
              <h2 className="text-balance font-display text-4xl font-bold leading-[1.02] tracking-tight">
                From a video app in 2015 to{" "}
                <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">stages</span> across UK,
                Europe and India.
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-display text-3xl font-bold" style={{ color: f.color }}>
                      {f.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">{f.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <TechLogo name="android" size={28} />
                <TechLogo name="kotlin" size={26} />
                <TechLogo name="compose" size={28} />
                <TechLogo name="java" size={28} />
                <span className="ml-auto font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Daily drivers
                </span>
              </div>
            </aside>

            <div className="space-y-5 text-[17px] leading-[1.8] text-slate-700">
              <p>
                <strong className="text-slate-900">Kartik Setia</strong> is a Senior Software Engineer (Android) at{" "}
                <strong className="text-slate-900">Vyntelligence</strong>, working remotely from Gurugram, and the
                person behind <strong className="text-slate-900">AndroidWithKartik</strong>. He has spent more than ten
                years in native Android — Kotlin, Jetpack Compose and Java — and still gets excited about cameras,
                video and shaving milliseconds off a cold start.
              </p>
              <p>
                He grew up in <strong className="text-slate-900">Fazilka</strong>, a small town on Punjab’s western
                border, and spent all twelve school years in the same school before heading to Patiala for computer
                science. College summers went into SQL and Spring; the final semester went into an Android internship.
                He never really switched off Android after that.{" "}
                <Link href="/education" className="font-semibold text-slate-900 underline underline-offset-4">
                  School &amp; certificates →
                </Link>
              </p>
              <p>
                The short version of the career: a first shopping app in 2015, almost five years with a London team on
                a learning app, and since 2020 the video-first world of Vyn — where he moved up to Senior in April
                2026.{" "}
                <Link href="/organization" className="font-semibold text-slate-900 underline underline-offset-4">
                  Every company and role →
                </Link>
              </p>
              <p>
                He likes building things nobody asked him to. <strong className="text-slate-900">Quotum</strong>{" "}
                connects nearby travellers; <strong className="text-slate-900">Kryvo</strong> is a whole AI team —
                CEO, manager and specialist agents — running on open models on a server he owns, so no code or
                customer data leaves the building.{" "}
                <Link href="/work" className="font-semibold text-slate-900 underline underline-offset-4">
                  See the apps →
                </Link>
              </p>
              <p>
                He thinks the Android community gave him most of what he knows, so he tries to give some back — on
                the <strong className="text-slate-900">Droidcon organising team</strong> since 2019, on stage, on hackathon juries, in answers on <A href={siteConfig.links.stackoverflow}>Stack Overflow</A>,
                in posts as <A href={siteConfig.links.instagramPro}>@androidwithkartik</A>, and since 2016 as a
                volunteer with <strong className="text-slate-900">Donate an Hour</strong>, giving time to education.{" "}
                <Link href="/activities" className="font-semibold text-slate-900 underline underline-offset-4">
                  Talks &amp; events →
                </Link>
              </p>
              <p>
                He speaks <strong className="text-slate-900">English, Hindi and Punjabi</strong>, has a passport with
                ten countries in it, and films the trips for{" "}
                <A href={siteConfig.links.youtube}>YouTube</A>.{" "}
                <Link href="/travels" className="font-semibold text-slate-900 underline underline-offset-4">
                  Watch the stories →
                </Link>
              </p>
              <p className="text-slate-500">
                Want to work together? Write to <A href={`mailto:${siteConfig.email}`}>{siteConfig.email}</A>.
              </p>
            </div>
          </div>
        </StoryCard>

        {/* ---------- Find me online ---------- */}
        <StoryCard>
          <Kicker n={2} label="Find me online" note="Instagram · YouTube" color="#EA4335" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {channels.map((c) => (
              <a
                key={c.kind}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-1"
              >
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: c.accent }} />
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                    <SocialIcon name={c.icon} size={26} />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-slate-900">{c.title}</p>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">{c.kind}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{c.text}</p>
                <p className="mt-4 text-sm font-bold transition-transform group-hover:translate-x-1" style={{ color: c.accent }}>
                  Open ↗
                </p>
              </a>
            ))}
          </div>
        </StoryCard>
      </Container>
    </StoryShell>
  );
}
