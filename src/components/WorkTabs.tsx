"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { linkedinNotes, openSource, series, workApps, type WorkApp } from "@/data/work";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Post = { slug: string; title: string; description: string; date: string; readingMinutes: number };

const TABS = [
  { id: "apps", label: "📱 Apps", color: "#34A853" },
  { id: "oss", label: "🧩 Open Source", color: "#4285F4" },
  { id: "articles", label: "✍️ Articles", color: "#EA4335" },
] as const;

export function WorkTabs({ posts }: { posts: Post[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("apps");

  return (
    <div>
      <div role="tablist" aria-label="My work" className="flex flex-wrap justify-center gap-2">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all",
                active
                  ? "border-slate-900 text-white shadow-[3px_3px_0_#0f172a]"
                  : "border-white/70 bg-white/90 text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-slate-900",
              )}
              style={active ? { background: t.color } : undefined}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10" role="tabpanel">
        {tab === "apps" ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {workApps.map((a) => (
              <AppCard key={a.name} a={a} />
            ))}
          </div>
        ) : null}

        {tab === "oss" ? (
          <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
            {openSource.map((o) => (
              <a
                key={o.name}
                href={o.href}
                target="_blank"
                rel="noreferrer"
                className="activity-in relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-white p-6 text-slate-900 shadow-[5px_5px_0_#0f172a] transition-transform hover:-translate-y-1"
              >
                <span className="absolute inset-x-0 top-0 h-2" style={{ background: o.color }} />
                <Image src={o.icon} alt="" width={40} height={40} unoptimized />
                <h3 className="mt-4 font-display text-2xl font-bold">{o.name}</h3>
                <p className="font-mono text-xs font-semibold text-slate-500">{o.handle}</p>
                <p className="mt-3 text-sm text-slate-600">{o.text}</p>
                <p className="mt-4 text-sm font-bold text-[#188038]">Open ↗</p>
              </a>
            ))}
          </div>
        ) : null}

        {tab === "articles" ? (
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <a
              href={series.href}
              target="_blank"
              rel="noreferrer"
              className="activity-in relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-gradient-to-br from-[#fdf2ff] to-white p-6 text-slate-900 shadow-[5px_5px_0_#0f172a] transition-transform hover:-translate-y-1 md:col-span-2"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Image src="/logos/social/instagram.svg" alt="" width={22} height={22} unoptimized />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E4405F]">Instagram series</span>
                <span className="rounded-full border border-[#34A853] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#188038]">Upcoming</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">{series.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{series.text}</p>
              <p className="mt-4 text-sm font-bold text-[#188038]">Follow @androidwithkartik ↗</p>
            </a>
            {linkedinNotes.map((n) => (
              <a
                key={n.title}
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="activity-in relative overflow-hidden rounded-3xl border-2 border-slate-900 bg-white p-6 text-slate-900 shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-2">
                  <Image src="/logos/social/linkedin.svg" alt="" width={18} height={18} unoptimized />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0A66C2]">LinkedIn · {n.tag}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{n.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{n.text}</p>
                <p className="mt-4 text-sm font-bold text-[#0A66C2]">Read on LinkedIn ↗</p>
              </a>
            ))}
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="activity-in rounded-3xl border border-white/60 bg-white/90 p-6 text-slate-900 shadow-[0_20px_50px_rgba(15,20,50,0.2)] backdrop-blur-md transition-transform hover:-translate-y-1"
              >
                <p className="font-mono text-xs font-semibold text-slate-500">
                  {new Date(p.date).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "2-digit" })} ·{" "}
                  {p.readingMinutes} min
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                <p className="mt-4 text-sm font-bold text-[#188038]">Read →</p>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ShowcaseCard({ a }: { a: WorkApp & { showcase: NonNullable<WorkApp["showcase"]> } }) {
  const { desktop, phone } = a.showcase;
  return (
    <article className="activity-in overflow-hidden rounded-[28px] border border-white/60 bg-white/90 text-slate-900 shadow-[0_24px_60px_rgba(15,20,50,0.25)] backdrop-blur-md lg:col-span-2">
      <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            {a.icon ? <Image src={a.icon} alt={`${a.name} icon`} width={52} height={52} className="rounded-xl ring-2 ring-slate-900" /> : null}
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight">{a.name}</h3>
              <p className="text-xs font-semibold text-slate-500">
                {a.by} · {a.years}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{a.text}</p>
          {a.flow ? (
            <ol className="mt-5 flex flex-wrap items-center gap-1.5">
              {a.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-xs font-bold text-slate-400" aria-hidden>→</span>}
                  <span
                    className="activity-in rounded-full border-2 border-slate-900 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-[2px_2px_0_#0f172a]"
                    style={{ animationDelay: `${i * 90}ms`, background: i === a.flow!.length - 1 ? "#ede9fe" : "#fff" }}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {a.tags.map((t) => (
              <span key={t} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* desktop window + phone */}
        <div className="relative pb-6 pr-10 sm:pr-16">
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_65%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl bg-[#17171c] shadow-[0_24px_50px_rgba(15,20,50,0.35)] ring-1 ring-slate-900/20">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[11px] font-semibold text-white/50">Kryvo · Desktop</span>
            </div>
            <div className="relative" style={{ aspectRatio: desktop.aspect }}>
              <Image src={desktop.src} alt={desktop.alt} fill quality={90} sizes="(max-width: 1024px) 90vw, 620px" className="object-cover object-top" />
            </div>
          </div>
          <div
            className="polaroid absolute -bottom-2 right-0 w-[26%] min-w-[84px] max-w-[170px] drop-shadow-[0_18px_30px_rgba(15,20,50,0.45)]"
            style={{ ["--tilt" as string]: "4deg", aspectRatio: phone.aspect }}
          >
            <Image src={phone.src} alt={phone.alt} fill quality={90} sizes="170px" className="object-contain" />
          </div>
          <p className="absolute -bottom-1 left-1 hidden font-serif text-sm italic text-slate-500 sm:block">Same team on desktop, web and phone</p>
        </div>
      </div>
    </article>
  );
}

function AppCard({ a }: { a: WorkApp }) {
  if (a.showcase) return <ShowcaseCard a={a as WorkApp & { showcase: NonNullable<WorkApp["showcase"]> }} />;
  const design = a.kind === "design";
  return (
    <article className={cn("activity-in overflow-hidden rounded-[28px] border border-white/60 bg-white/90 text-slate-900 shadow-[0_24px_60px_rgba(15,20,50,0.25)] backdrop-blur-md", design && "lg:col-span-2")}>
      <div className={cn("grid gap-6 p-6 sm:p-7", design ? "md:grid-cols-[1.2fr_0.8fr]" : "sm:grid-cols-[auto_1fr]")}>
        {/* screenshots */}
        <div className={cn("flex items-center justify-center gap-3", design && "md:order-2")}>
          {a.flow ? (
            <ol className="flex w-full flex-col items-center gap-1.5 sm:w-[170px]">
              {a.flow.map((step, i) => (
                <li key={step} className="contents">
                  {i > 0 && <span className="text-xs font-bold text-slate-400" aria-hidden>↓</span>}
                  <span
                    className="activity-in w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-1.5 text-center text-xs font-bold text-slate-800 shadow-[2px_2px_0_#0f172a]"
                    style={{ animationDelay: `${i * 90}ms`, background: i === a.flow!.length - 1 ? "#ede9fe" : undefined }}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          ) : null}
          {a.shots.map((s, i) =>
            design ? (
              <div key={s.src} className="polaroid relative w-full overflow-hidden rounded-2xl bg-white p-2 shadow-[0_12px_30px_rgba(15,20,50,0.18)]" style={{ ["--tilt" as string]: "-1.5deg" }}>
                <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: s.aspect }}>
                  <Image src={s.src} alt={s.alt} fill sizes="(max-width: 768px) 90vw, 600px" className="object-cover" />
                </div>
              </div>
            ) : (
              <div
                key={s.src}
                className="polaroid rounded-[22px] bg-slate-900 p-1.5 shadow-[0_14px_30px_rgba(15,20,50,0.3)]"
                style={{ ["--tilt" as string]: `${[-3, 3][i % 2]}deg` }}
              >
                <div className="relative h-[230px] overflow-hidden rounded-[17px] bg-slate-800" style={{ aspectRatio: s.aspect }}>
                  <Image src={s.src} alt={s.alt} fill sizes="140px" className="object-cover object-top" />
                </div>
              </div>
            ),
          )}
        </div>

        {/* text */}
        <div className={cn("flex flex-col", design && "md:order-1 md:justify-center")}>
          <div className="flex items-center gap-3">
            {a.icon ? (
              <Image src={a.icon} alt={`${a.name} icon`} width={48} height={48} className="rounded-xl ring-2 ring-slate-900" />
            ) : (
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl font-display text-sm font-bold text-white ring-2 ring-slate-900" style={{ background: a.color }}>
                {a.initials}
              </span>
            )}
            <div>
              <h3 className="font-display text-xl font-bold leading-tight">{a.name}</h3>
              <p className="text-xs font-semibold text-slate-500">
                {a.by} · {a.years}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{a.text}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {a.tags.map((t) => (
              <span key={t} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                {t}
              </span>
            ))}
          </div>
          {a.link ? (
            <a
              href={a.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-bold"
              style={{ color: a.color === "#8dc63f" ? "#4d7c0f" : a.color }}
            >
              {a.link.label} ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
