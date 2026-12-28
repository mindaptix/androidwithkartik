import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { TechLogo } from "@/components/TechLogo";

export const metadata = pageMetadata({
  path: "/education",
  title: "Education & Google Android Certification",
  description:
    "Kartik Setia’s education: B.Tech in Computer Science from Punjabi University Patiala and the Google Associate Android Developer certification (2018).",
  keywords: ["Google certified Android developer", "Associate Android Developer"],
});

const onTheRoad = [
  { emoji: "🎟️", title: "Droidcon India 2026", text: "Ticket sponsored by Eduardo P. & Greg Fawson — two days of CameraX, Media3 and Compose sessions with the Googlers.", color: "#34A853" },
  { emoji: "🥽", title: "next.app devCon · Berlin", text: "Notes on Android XR: Jetpack XR SDK, ARCore anchors and offline AI that answers from equipment manuals.", color: "#4285F4" },
  { emoji: "✉️", title: "Android Dev Summit London", text: "Invited by Google. Skipped it — and followed every update with a healthy dose of FOMO.", color: "#EA4335" },
  { emoji: "🤲", title: "Donate an Hour · DoaR India", text: "Volunteering an hour for education since September 2016.", color: "#F9AB00" },
];

const courses = [
  {
    title: "Kotlin Quick Start for Java Developers",
    issuer: "Udemy",
    when: "Mar 2023",
    note: "The Java → Kotlin switch, done properly.",
    color: "#a435f0",
    mark: "U",
  },
  {
    title: "Creative Thinking: Techniques and Tools for Success",
    issuer: "Imperial College London",
    when: "May 2020",
    note: "Tools for coming up with — and testing — new ideas.",
    color: "#003e74",
    mark: "IC",
  },
];

const beyond = [
  { name: "Kotlin Multiplatform", logo: "/logos/kotlin.svg" },
  { name: "Swift · iOS", logo: "/logos/skills/swift.svg" },
  { name: "Next.js", logo: "/logos/skills/nextjs.svg" },
  { name: "React", logo: "/logos/skills/react.svg" },
  { name: "Python", logo: "/logos/skills/python.svg" },
  { name: "Generative AI on Android", logo: "/logos/android.svg" },
];

export default function EducationPage() {
  return (
    <StoryShell from={0.12} to={0.46} skyline="university" guide="School taught the basics. Android taught the rest 🎓">
      <Container className="pt-10 sm:pt-14">
        <StoryCard>
          <Kicker n={1} label="Education" note="School · College · Certification" color="#F9AB00" />
          <h1 className="mt-4 font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
            Education: learning, <span className="font-serif text-[1.1em] font-normal italic text-[#F9AB00]">always</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            From DC DAV in Fazilka to a B.Tech in Computer Science at Punjabi University, Patiala — then a Google
            certification and a habit of learning from the Android community ever since.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {/* College */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#0f172a]">
              <span className="absolute inset-x-0 top-0 h-2 bg-[#4285F4]" />
              <div className="flex items-center justify-between">
                <span className="relative block h-16 w-16 overflow-hidden rounded-full bg-white ring-2 ring-slate-900">
                  <Image src="/logos/punjabi-university.png" alt="Punjabi University Patiala logo" fill sizes="64px" className="object-contain" />
                </span>
                <span className="rounded-full bg-[#4285F4] px-3 py-1 font-mono text-xs font-bold text-white">2011 – 2015</span>
              </div>
              <p className="mt-5 font-mono text-xs font-bold uppercase tracking-widest text-slate-400">College</p>
              <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-slate-900">Punjabi University</h2>
              <p className="text-sm font-semibold text-slate-500">Patiala, Punjab</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Four years of CS fundamentals — and the summers that turned into SQL training at CMC and a Spring web internship at UV Softs.
              </p>
              <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 ring-1 ring-slate-200">
                B.Tech in Computer Science &amp; Engineering
              </p>
            </div>

            {/* School */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#0f172a]">
              <span className="absolute inset-x-0 top-0 h-2 bg-[#F9AB00]" />
              <div className="flex items-center justify-between">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#fff4d6] font-display text-lg font-black text-[#b45309] ring-2 ring-slate-900">
                  DAV
                </span>
                <span className="rounded-full bg-[#F9AB00] px-3 py-1 font-mono text-xs font-bold text-white">Class 1 – 12 · 2011</span>
              </div>
              <p className="mt-5 font-mono text-xs font-bold uppercase tracking-widest text-slate-400">School</p>
              <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-slate-900">DC DAV Public School</h2>
              <p className="text-sm font-semibold text-slate-500">Fazilka, Punjab</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Twelve years in one school, finishing senior secondary (2009 – 2011) in the science stream.
              </p>
              <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 ring-1 ring-slate-200">
                Non-Medical · Physics, Chemistry &amp; Maths
              </p>
            </div>

            {/* Certificate */}
            <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-[0_24px_50px_rgba(15,20,50,0.25)]">
              <div className="relative h-full rounded-[20px] border-[3px] border-double border-[#c9b06b] bg-[radial-gradient(circle_at_80%_20%,#fff8e1,transparent_60%)] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC04]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">Mar 2018</span>
                </div>
                <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">Certified</p>
                <h2 className="mt-1 font-serif text-3xl italic text-slate-900">Associate Android Developer</h2>
                <p className="mt-2 text-sm text-slate-600">Issued by Google for Developers — a hands-on exam building a real Android app.</p>
                <p className="mt-2 font-mono text-[11px] font-semibold text-slate-400">Credential ID 11338738</p>
                <div className="mt-5 flex items-center justify-between">
                  <TechLogo name="android" size={40} />
                  <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#34A853] text-2xl text-white shadow-[0_0_0_6px_#d9f2df]">
                    ✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={["Fazilka", "Patiala", "B.Tech CSE", "Google AAD", "Udemy", "Imperial College London", "Android XR", "Donate an Hour"]} />
      </div>

      <Container className="space-y-8 pb-8 pt-12">
        {/* Learning on the road */}
        <StoryCard>
          <Kicker n={2} label="Learning on the road" note="Conferences · Volunteering" color="#34A853" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            The <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">community</span> classroom
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {onTheRoad.map((c) => (
              <div key={c.title} className="relative overflow-hidden rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-1">
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: c.color }} />
                <p className="text-3xl">{c.emoji}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
          <Link href="/activities" className="mt-6 inline-flex text-sm font-bold text-[#188038] hover:underline">
            See all activities →
          </Link>
        </StoryCard>

        {/* Short courses */}
        <StoryCard>
          <Kicker n={3} label="Short courses" note="Licences & certifications" color="#a435f0" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            Still <span className="font-serif text-[1.1em] font-normal italic text-[#a435f0]">enrolling</span>
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {courses.map((c, i) => (
              <div
                key={c.title}
                className="activity-in relative flex gap-4 overflow-hidden rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0_#0f172a]"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-black text-white"
                  style={{ background: c.color }}
                >
                  {c.mark}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    {c.issuer} · {c.when}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </StoryCard>

        {/* Beyond Android */}
        <StoryCard>
          <Kicker n={4} label="Beyond Android" note="Growing the toolbox" color="#9b5cf6" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            Always adding <span className="font-serif text-[1.1em] font-normal italic text-[#9b5cf6]">something new</span>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {beyond.map((b) => (
              <li key={b.name} className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-slate-700 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 ring-1 ring-slate-200">
                  <Image src={b.logo} alt="" width={20} height={20} unoptimized />
                </span>
                {b.name}
              </li>
            ))}
          </ul>
          <Link href="/skills" className="mt-6 inline-flex text-sm font-bold text-[#188038] hover:underline">
            See all skills →
          </Link>
        </StoryCard>
      </Container>
    </StoryShell>
  );
}
