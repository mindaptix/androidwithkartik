import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { currentOrg, earlyDays, pastOrgs, sideProject, type Org } from "@/data/organizations";

export const metadata = pageMetadata({
  path: "/organization",
  title: "Android Development Experience at Vyntelligence & More",
  description:
    "Where Kartik Setia has built Android apps: Vyntelligence (Vyn SmartVideoNotes), humanLearning in London, AppWebStudios, StalkBuyLove and Cwide Softech.",
  keywords: ["Android development experience", "Vyntelligence", "humanLearning"],
});

function OrgIcon({ org, size = 56 }: { org: Org; size?: number }) {
  return org.icon ? (
    <span className="relative block shrink-0 overflow-hidden rounded-2xl ring-2 ring-slate-900" style={{ width: size, height: size }}>
      <Image src={org.icon} alt={`${org.name} logo`} fill sizes={`${size}px`} className="object-cover" />
    </span>
  ) : (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-2xl font-display text-base font-bold text-white ring-2 ring-slate-900"
      style={{ width: size, height: size, background: org.color }}
    >
      {org.initials}
    </span>
  );
}

export default function OrganizationPage() {
  const o = currentOrg;
  return (
    <StoryShell from={0.26} to={0.62} skyline="campus" guide="Where Kartik ships Android every day 🏢">
      <Container className="pt-10 sm:pt-14">
        {/* ---------- Current organization ---------- */}
        <StoryCard className="overflow-hidden">
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Kicker n={1} label="Current organization" note={`${o.start} – ${o.end}`} color="#34A853" />
              <div className="mt-5 flex items-center gap-4">
                <OrgIcon org={o} size={64} />
                <div>
                  <h1 className="font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl">
                    <span className="font-serif font-normal italic text-[#6aa324]">Vyn</span>telligence
                    <span className="mt-2 block text-xl font-semibold leading-snug tracking-normal text-slate-600 sm:text-2xl">
                      Mobile app development experience
                    </span>
                  </h1>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-600">
                    <span>{o.role}</span>
                    <span className="text-slate-300">·</span>
                    <span>{o.place}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f5d6] px-2.5 py-0.5 text-xs font-bold text-[#3f6b12]">
                      <span className="live-dot" aria-hidden /> Here now
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-6 text-[17px] leading-relaxed text-slate-700">{o.summary}</p>

              {/* promotion ladder */}
              <div className="mt-5 flex flex-wrap items-stretch gap-2">
                {o.roles.map((r, i) => (
                  <div key={r.title} className="flex items-center gap-2">
                    {i > 0 && <span className="font-display text-xl font-bold text-[#8dc63f]" aria-hidden>→</span>}
                    <div
                      className={`rounded-2xl border-2 px-4 py-2.5 ${r.now ? "border-slate-900 bg-[#e8f5d6] shadow-[3px_3px_0_#0f172a]" : "border-dashed border-slate-300 bg-white"}`}
                    >
                      <p className="text-sm font-bold text-slate-900">{r.title}</p>
                      <p className="font-mono text-[11px] font-semibold text-slate-500">
                        {r.from} – {r.to}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {o.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-700 shadow-sm">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8dc63f] text-[11px] font-bold text-white">
                      ✓
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href={o.product.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-4 rounded-2xl border-2 border-slate-900 bg-white p-3 pr-5 shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-0.5"
              >
                <span className="relative h-12 w-[66px]">
                  <Image src={o.product.logo} alt="Vyn SmartVideoNotes logo" fill sizes="66px" className="object-contain" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-slate-900">{o.product.name}</span>
                  <span className="block text-xs font-semibold text-[#188038]">Get it on Google Play ↗</span>
                </span>
              </a>
            </div>

            <div className="relative mx-auto w-[220px] sm:w-[250px]">
              <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(141,198,63,0.35),transparent_65%)] blur-2xl" />
              <div className="polaroid relative rounded-[30px] bg-slate-900 p-2 shadow-[0_24px_50px_rgba(15,20,50,0.35)]" style={{ ["--tilt" as string]: "3deg" }}>
                <div className="relative overflow-hidden rounded-[24px] bg-slate-800" style={{ aspectRatio: "674 / 1486" }}>
                  <Image src={o.product.screenshot} alt="Vyn SmartVideoNotes storyboards screen" fill sizes="250px" className="object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={["Vyntelligence", "humanLearning", "AppWebStudios", "StalkBuyLove", "Cwide Softech", "UV Softs", "CMC Ltd", "Gurugram", "London", "Remote"]} />
      </div>

      {/* ---------- Career path ---------- */}
      <Container className="pb-8 pt-12">
        <StoryCard>
          <Kicker n={2} label="Before Vyntelligence" note="2013 – 2020" color="#4285F4" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            The <span className="font-serif text-[1.1em] font-normal italic text-[#4285F4]">path</span> so far
          </h2>

          <ol className="relative mt-8 space-y-5 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-1 before:rounded-full before:bg-gradient-to-b before:from-[#4285F4] before:via-slate-200 before:to-transparent">
            {pastOrgs.map((org) => (
              <li key={org.name} className="relative grid grid-cols-[56px_1fr] gap-4 sm:gap-6">
                <div className="relative z-10 pt-2">
                  <OrgIcon org={org} />
                </div>
                <div className="rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0_#0f172a]">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-900">{org.name}</h3>
                      <p className="text-sm font-semibold text-slate-500">
                        {org.role} · {org.place}
                      </p>
                    </div>
                    <span className="rounded-full px-3 py-1 font-mono text-xs font-bold text-white" style={{ background: org.color }}>
                      {org.start === org.end ? org.start : `${org.start} – ${org.end}`}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] text-slate-700">{org.summary}</p>
                  {org.tags?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {org.tags.map((t) => (
                        <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                    {org.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span style={{ color: org.color }}>▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  {org.apps?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {org.apps.map((a) => (
                        <a
                          key={a.name}
                          href={a.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 text-xs font-bold text-slate-700 hover:border-slate-900"
                        >
                          {a.icon ? (
                            <Image src={a.icon} alt="" width={22} height={22} className="rounded-md" />
                          ) : (
                            <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-md text-[9px] text-white" style={{ background: org.color }}>
                              {org.initials}
                            </span>
                          )}
                          {a.name} ↗
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          {/* early days */}
          <p className="mt-10 font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">Before Android · college years</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {earlyDays.map((e) => (
              <div key={e.name} className="flex items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white/80 p-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl">{e.emoji}</span>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-slate-900">{e.what}</p>
                  <p className="text-sm text-slate-600">
                    {e.name} · {e.where}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-slate-400">
                    {e.when} · {e.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* side project */}
          <a
            href={sideProject.href}
            target="_blank"
            rel="noreferrer"
            className="mt-8 flex items-center gap-4 rounded-2xl border border-dashed border-[#f0567a] bg-[#fff5f8] p-4 transition-transform hover:-translate-y-0.5"
          >
            <Image src={sideProject.icon} alt="Quotum logo" width={48} height={48} className="rounded-xl" />
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f0567a]">Side project</p>
              <p className="font-display text-lg font-bold text-slate-900">{sideProject.name}</p>
              <p className="text-sm text-slate-600">{sideProject.text}</p>
            </div>
            <span className="ml-auto text-sm font-bold text-[#f0567a]">Visit ↗</span>
          </a>
        </StoryCard>
      </Container>
    </StoryShell>
  );
}
