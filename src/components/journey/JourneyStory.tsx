"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AppInfo, JourneyChapter, JourneyPhoto } from "@/data/journey";
import { CitySkyline } from "@/components/journey/Skylines";
import { CityScene } from "@/components/journey/CityScene";
import { ChapterDecor } from "@/components/journey/ChapterDecor";
import { TechLogo, WithLogo, logoFor } from "@/components/TechLogo";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Sky colour keyframes: scroll progress 0 → 1 runs night → day → night */
/* ------------------------------------------------------------------ */

type Stop = { p: number; top: string; bottom: string; city: string; night: number };

const STOPS: Stop[] = [
  { p: 0.0, top: "#070b1f", bottom: "#1b1a46", city: "#0d1030", night: 1 },
  { p: 0.1, top: "#1d2357", bottom: "#6b4a85", city: "#151a40", night: 0.8 },
  { p: 0.2, top: "#4d5ea8", bottom: "#f6b07a", city: "#3a3560", night: 0.3 },
  { p: 0.33, top: "#7fbff0", bottom: "#fde9cf", city: "#4f6a8f", night: 0 },
  { p: 0.5, top: "#4ea6ef", bottom: "#d6efff", city: "#5b7a9e", night: 0 },
  { p: 0.64, top: "#f3a65a", bottom: "#ffe1a8", city: "#6b4b5e", night: 0.1 },
  { p: 0.76, top: "#6b3f8f", bottom: "#f37a5a", city: "#3b2546", night: 0.4 },
  { p: 0.88, top: "#1e1f55", bottom: "#7a3f78", city: "#1a1438", night: 0.8 },
  { p: 1.0, top: "#050816", bottom: "#141436", city: "#0a0c24", night: 1 },
];

function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

export function skyAt(p: number) {
  const i = Math.max(0, STOPS.findIndex((s) => s.p >= p) - 1);
  const a = STOPS[i];
  const b = STOPS[Math.min(STOPS.length - 1, i + 1)];
  const t = b.p === a.p ? 0 : Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
  return {
    top: mix(a.top, b.top, t),
    bottom: mix(a.bottom, b.bottom, t),
    city: mix(a.city, b.city, t),
    night: a.night + (b.night - a.night) * t,
  };
}

/* Deterministic star field so server and client render the same markup. */
const STARS = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 137.5) % 100,
  y: ((i * 53.3) % 62) + 2,
  s: (i % 3) + 1,
  d: (i % 7) * 0.6,
}));

const FINALE = 1000;

const ACCENT: Record<JourneyChapter["accent"], string> = {
  green: "#34A853",
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#F9AB00",
};

/* ------------------------------------------------------------------ */

export function Sky({ skyRef }: { skyRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={skyRef}
      aria-hidden
      className="journey-sky pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* stars */}
      <div className="absolute inset-0" style={{ opacity: "var(--night)" }}>
        {STARS.map((s, i) => (
          <span
            key={i}
            className="journey-star absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              animationDelay: `${s.d}s`,
            }}
          />
        ))}
      </div>

      {/* sun */}
      <div
        className="absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: "var(--sun-x)",
          top: "var(--sun-y)",
          opacity: "var(--sun-o)",
          background: "radial-gradient(circle, #fff7d6 0%, #ffd66b 45%, rgba(255,214,107,0) 70%)",
          boxShadow: "0 0 120px 40px rgba(255, 214, 107, 0.35)",
        }}
      />

      {/* moon */}
      <div
        className="absolute right-[12%] top-[14%] h-16 w-16 rounded-full"
        style={{
          opacity: "var(--night)",
          background: "radial-gradient(circle at 35% 35%, #ffffff, #dfe6ff 60%, #b9c3ef)",
          boxShadow: "0 0 60px 10px rgba(200, 210, 255, 0.35)",
        }}
      />

      {/* clouds */}
      <div style={{ opacity: "calc(1 - var(--night))" }}>
        {[
          { top: "16%", w: 180, dur: 70, delay: 0 },
          { top: "28%", w: 120, dur: 90, delay: -30 },
          { top: "10%", w: 240, dur: 110, delay: -60 },
        ].map((c, i) => (
          <svg
            key={i}
            viewBox="0 0 200 70"
            className="journey-cloud absolute"
            style={{ top: c.top, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
          >
            <path
              d="M20 60h150a28 28 0 0 0-6-55 40 40 0 0 0-74 6A26 26 0 0 0 46 30 18 18 0 0 0 20 60z"
              fill="rgba(255,255,255,0.9)"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}

export function AndroidGuide({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden>
      <g className="guide-antenna">
        <line x1="38" y1="28" x2="28" y2="10" stroke="#3ddc84" strokeWidth="6" strokeLinecap="round" />
        <line x1="82" y1="28" x2="92" y2="10" stroke="#3ddc84" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M20 62a40 40 0 0 1 80 0z" fill="#3ddc84" />
      <g className="guide-eyes">
        <circle cx="44" cy="46" r="5" fill="#0b1a10" />
        <circle cx="76" cy="46" r="5" fill="#0b1a10" />
      </g>
      <rect x="20" y="66" width="80" height="50" rx="12" fill="#3ddc84" />
      <rect x="40" y="80" width="40" height="20" rx="6" fill="#0b1a10" opacity="0.15" />
      <rect x="4" y="68" width="12" height="38" rx="6" fill="#3ddc84" className="guide-wave" />
      <rect x="104" y="68" width="12" height="38" rx="6" fill="#3ddc84" />
    </svg>
  );
}

function AppChips({ apps }: { apps: AppInfo[] }) {
  return (
    <div className="mt-6">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Apps I built</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {apps.map((a) => {
          const inner = (
            <>
              {a.icon ? (
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-slate-200">
                  <Image src={a.icon} alt={`${a.name} app icon`} fill sizes="44px" className="object-cover" />
                </span>
              ) : (
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                  style={{ background: a.color ?? "#334155" }}
                >
                  {a.initials ?? a.name.slice(0, 1)}
                </span>
              )}
              <span className="min-w-0 pr-1">
                <span className="block truncate text-sm font-bold text-slate-900">{a.name}</span>
                <span className="block truncate text-[11px] text-slate-500">
                  {a.maker}
                  {a.store ? <span className="font-semibold text-slate-700"> · {a.store.label} ↗</span> : null}
                </span>
              </span>
            </>
          );
          const cls =
            "flex max-w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-1.5 pr-3 shadow-sm transition-transform hover:-translate-y-0.5";
          return a.store ? (
            <a key={a.name} href={a.store.href} target="_blank" rel="noreferrer" className={cls}>
              {inner}
            </a>
          ) : (
            <div key={a.name} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const TILT = [-2.2, 1.6, -1.2, 2.4, -1.8];
const TAPE = ["#ffe58a", "#bfe3ff", "#ffc8d8", "#c9f2d6"];

type MediaItem =
  | { kind: "phone"; src: string; alt: string; aspect: string; app: string }
  | { kind: "photo"; photo: JourneyPhoto };

function mediaFor(ch: JourneyChapter): MediaItem[] {
  const phones: MediaItem[] = (ch.apps ?? []).flatMap((a) =>
    (a.screenshots ?? []).map((s) => ({ kind: "phone" as const, src: s.src, alt: s.alt, aspect: s.aspect ?? "9 / 19", app: a.name })),
  );
  const photos: MediaItem[] = (ch.photos ?? []).map((p) => ({ kind: "photo" as const, photo: p }));
  return [...phones, ...photos];
}

/** Short muted clip that plays only while it is on screen (saves data and battery). */
function LoopClip({ src, poster, label, objectPosition }: { src: string; poster: string; label: string; objectPosition?: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="absolute inset-0 h-full w-full object-cover"
        style={objectPosition ? { objectPosition } : undefined}
      />
      <span aria-hidden className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white">
        ● clip
      </span>
    </>
  );
}

/** Phones + taped polaroids in one horizontal, snap-scrolling strip with arrow buttons. */
function MediaStrip({ items, color }: { items: MediaItem[]; color: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    const raf = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Jump to the next / previous item instead of a fixed distance, so snapping never pulls it back.
  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const lefts = kids.map((k) => k.offsetLeft - el.offsetLeft - 12);
    const x = el.scrollLeft;
    const target = dir > 0 ? lefts.find((l) => l > x + 8) : [...lefts].reverse().find((l) => l < x - 8);
    const left = target ?? (dir > 0 ? el.scrollWidth : 0);
    el.scrollTo({ left, behavior: "smooth" });
    // Some embedded browsers ignore smooth scrolling; make sure it still moves.
    window.setTimeout(() => {
      if (Math.abs(el.scrollLeft - x) < 2 && Math.abs(left - x) > 2) el.scrollTo({ left });
    }, 450);
  };
  const overflow = !(edges.start && edges.end);

  return (
    // --strip-h: height of every item in the strip (bigger on desktop, where it has its own column).
    <div className="relative min-w-0 [--strip-h:270px] md:[--strip-h:360px] xl:[--strip-h:400px]">
      <div
        ref={ref}
        className="media-strip -mx-2 flex snap-x snap-mandatory scroll-px-3 items-center gap-5 overflow-x-auto px-3 pb-5 pt-5"
      >
        {items.map((it, i) => {
          const tilt = `${TILT[i % TILT.length]}deg`;
          if (it.kind === "phone") {
            return (
              <figure
                key={it.src}
                className="polaroid shrink-0 snap-start rounded-[24px] bg-slate-900 p-1.5 shadow-[0_14px_30px_rgba(15,20,50,0.3)]"
                style={{ ["--tilt" as string]: tilt }}
              >
                <div
                  className="relative overflow-hidden rounded-[19px] bg-slate-800"
                  style={{ height: "calc(var(--strip-h) - 12px)", aspectRatio: it.aspect }}
                >
                  <Image src={it.src} alt={it.alt} fill sizes="240px" className="object-cover object-top" />
                </div>
                <figcaption className="sr-only">{it.app}</figcaption>
              </figure>
            );
          }
          const p = it.photo;
          const w = p.landscape ? "calc(var(--strip-h) * 1.35)" : "calc(var(--strip-h) * 0.72)";
          return (
            <figure
              key={p.src}
              className="polaroid relative shrink-0 snap-start bg-white p-2 pb-1 shadow-[0_12px_30px_rgba(15,20,50,0.18)] ring-1 ring-slate-900/5"
              style={{ ["--tilt" as string]: tilt, width: w }}
            >
              <span
                aria-hidden
                className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] opacity-80 shadow-sm"
                style={{ background: TAPE[i % TAPE.length] }}
              />
              <div className="relative overflow-hidden bg-slate-200" style={{ height: "calc(var(--strip-h) - 44px)" }}>
                {p.video ? (
                  <LoopClip src={p.video} poster={p.src} label={p.alt} objectPosition={p.objectPosition} />
                ) : (
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    quality={90}
                    sizes={p.landscape ? "540px" : "290px"}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    style={p.objectPosition ? { objectPosition: p.objectPosition } : undefined}
                  />
                )}
              </div>
              {p.caption ? (
                <figcaption className="truncate px-1 pb-1 pt-1.5 font-serif text-[14px] italic text-slate-700">
                  {p.caption}
                  {i === 0 ? <span style={{ color }}> ✦</span> : null}
                </figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>

      {overflow ? (
        <div className="mt-1 flex items-center justify-end gap-2">
          <span className="mr-auto font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            {items.length} moments · swipe →
          </span>
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d)}
              disabled={d < 0 ? edges.start : edges.end}
              aria-label={d < 0 ? "Previous photos" : "Next photos"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-sm font-bold text-slate-900 shadow-[2px_2px_0_#0f172a] transition-opacity disabled:opacity-30"
            >
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Small waving country flag drawn in SVG (emoji flags don't render on Windows). */
function Flag({ country }: { country: "de" | "in" | "gb" }) {
  const label = country === "de" ? "Germany flag" : country === "gb" ? "United Kingdom flag" : "India flag";
  return (
    <svg
      viewBox="0 0 30 20"
      role="img"
      aria-label={label}
      className="flag-wave ml-3 inline-block h-[0.62em] w-auto rounded-[3px] align-[0.02em] shadow-[0_3px_8px_rgba(15,20,50,0.25)] ring-1 ring-black/10"
    >
      {country === "gb" ? (
        <>
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6" />
          <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.4" />
        </>
      ) : country === "de" ? (
        <>
          <rect width="30" height="6.67" fill="#000" />
          <rect y="6.67" width="30" height="6.67" fill="#dd0000" />
          <rect y="13.33" width="30" height="6.67" fill="#ffce00" />
        </>
      ) : (
        <>
          <rect width="30" height="6.67" fill="#ff9933" />
          <rect y="6.67" width="30" height="6.67" fill="#fff" />
          <rect y="13.33" width="30" height="6.67" fill="#138808" />
          <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
        </>
      )}
    </svg>
  );
}

function ChapterCard({ ch, index }: { ch: JourneyChapter; index: number }) {
  const color = ACCENT[ch.accent];
  const text = (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className="inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
          style={{ background: color }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-sm font-bold">{ch.kicker}</span>
        <span className="font-mono text-xs text-slate-500">{ch.time}</span>
        <span className="text-xs text-slate-400">·</span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          {ch.place}
        </span>
      </div>

      <h2 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-[2.75rem]">
        {ch.title.lead}{" "}
        <span className="font-serif text-[1.1em] font-normal italic" style={{ color }}>
          {ch.title.accent}
        </span>
        {logoFor(ch.title.accent) ? (
          <TechLogo name={logoFor(ch.title.accent)!} size={40} className="ml-2 align-[-0.1em]" />
        ) : null}
        {ch.flag ? <Flag country={ch.flag} /> : null}
      </h2>

      <p className="mt-2 font-mono text-xs font-semibold text-slate-500">{ch.when}</p>

      <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{ch.body}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {ch.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
          >
            <WithLogo text={t} size={14} />
          </span>
        ))}
      </div>

      {ch.apps?.length ? <AppChips apps={ch.apps} /> : null}

      {ch.link ? (
        <a
          href={ch.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1 text-sm font-bold hover:underline"
          style={{ color }}
        >
          {ch.link.label} ↗
        </a>
      ) : null}

    </div>
  );

  return (
    <div className="relative rounded-[28px] border border-white/60 bg-white/90 p-6 text-slate-900 shadow-[0_30px_80px_rgba(15,20,50,0.25)] backdrop-blur-md sm:p-7">
      {text}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function JourneyStory({
  hero,
  marquee,
  chapters,
  email,
}: {
  hero: {
    eyebrow: string;
  /** Plain-words job title, part of the H1. */
  role: string;
    lines: { lead: string; accent: string }[];
    body: string;
    guide: string;
    cutout?: { src: string; alt: string };
  };
  marquee: string[];
  chapters: JourneyChapter[];
  email: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(-1);
  const [hudVisible, setHudVisible] = useState(true);
  const [intro, setIntro] = useState<JourneyChapter["intro"] | null>(null);
  const [rotation, setRotation] = useState({ chapter: -1, tick: 0 });
  const activeRef = useRef(-1);
  const shownIntros = useRef(new Set<number>());

  // Scroll → sky colours (written straight to CSS variables, no re-render).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      const sky = skyRef.current;
      if (!root || !sky) return;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, r.height - vh);
      const p = Math.min(1, Math.max(0, -r.top / total));
      const c = skyAt(p);
      sky.style.setProperty("--sky-top", c.top);
      sky.style.setProperty("--sky-bottom", c.bottom);
      sky.style.setProperty("--night", c.night.toFixed(3));
      root.style.setProperty("--city", c.city);
      root.style.setProperty("--night", c.night.toFixed(3));

      // Sun arcs across the sky between dawn and sunset.
      const t = Math.min(1, Math.max(0, (p - 0.14) / 0.66));
      sky.style.setProperty("--sun-x", `${10 + t * 80}%`);
      sky.style.setProperty("--sun-y", `${72 - Math.sin(t * Math.PI) * 56}%`);
      sky.style.setProperty("--sun-o", String(p > 0.12 && p < 0.84 ? 1 - c.night : 0));

      setHudVisible(r.bottom > vh * 0.75);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Which chapter is in the middle of the screen → clock + guide text.
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    if (!els?.length) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const idx = Number(e.target.getAttribute("data-chapter"));
          setActive(idx);
          activeRef.current = idx;
          // First visit to a chapter with an intro → short cinematic letterbox.
          const intro = chapters[idx]?.intro;
          if (intro && !shownIntros.current.has(idx)) {
            shownIntros.current.add(idx);
            setIntro(intro);
            timers.push(window.setTimeout(() => setIntro(null), 2900));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [chapters]);

  // Rotate through a chapter's extra guide lines while it stays on screen.
  useEffect(() => {
    const id = window.setInterval(() => {
      const a = activeRef.current;
      setRotation((r) => (r.chapter === a ? { chapter: a, tick: r.tick + 1 } : { chapter: a, tick: 1 }));
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const atFinale = active === FINALE;
  const current = active >= 0 && !atFinale ? chapters[active] : null;
  const extraLines = current?.guideLines ?? [];
  const tick = rotation.chapter === active ? rotation.tick : 0;
  const guideText = atFinale
    ? "That’s the story so far. The next chapter could be with your team 👋"
    : current
      ? tick > 0 && extraLines.length
        ? extraLines[(tick - 1) % extraLines.length]
        : current.guide
      : hero.guide;
  const clockTime = atFinale ? "00:00" : (current?.time ?? "05:00");
  const clockLabel = atFinale ? "What’s next?" : (current?.when ?? "Before it all");

  return (
    <div ref={rootRef} className="journey relative">
      <Sky skyRef={skyRef} />

      {/* ---------------- Hero ---------------- */}
      <section data-chapter={-1} className="relative z-10 flex min-h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute right-[8%] top-[18%] hidden md:block" aria-hidden>
          {[
            { c: "#4285F4", x: 0, y: 0, d: 0 },
            { c: "#EA4335", x: 120, y: 60, d: 0.8 },
            { c: "#FBBC04", x: -60, y: 140, d: 1.6 },
            { c: "#34A853", x: 160, y: 200, d: 2.4 },
          ].map((f, i) => (
            <span
              key={i}
              className="journey-burst absolute"
              style={{ left: f.x, top: f.y, color: f.c, animationDelay: `${f.d}s` }}
            />
          ))}
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 pb-40 pt-16 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-8 font-display text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-8xl">
            <span className="mb-5 block font-sans text-xl font-semibold tracking-normal text-[#7ee8b0] sm:text-2xl">
              {hero.role}
            </span>
            {hero.lines.map((l, i) => (
              <span key={i} className="block">
                {l.lead}{" "}
                <span
                  className="font-serif text-[1.08em] font-normal italic"
                  style={{ color: i === 0 ? "#7ee8b0" : "#ffc857" }}
                >
                  {l.accent}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75">{hero.body}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`#${chapters[0]?.id ?? ""}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-slate-900 transition-transform hover:-translate-y-0.5"
            >
              Walk through the journey ↓
            </a>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Let’s talk →
            </Link>
            <Link
              href="/services/hire-mobile-app-developer"
              className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Hire a mobile app developer →
            </Link>
          </div>
        </div>

        {hero.cutout ? (
          <div className="hero-cutout pointer-events-none absolute right-[max(9vw,calc((100vw-80rem)/2+5rem))] top-[12vh] z-10 hidden h-[54vh] max-h-[600px] xl:block">
            <div className="absolute inset-x-[-30%] bottom-0 h-1/2 rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(126,232,176,0.35),transparent_65%)] blur-2xl" />
            <Image
              src={hero.cutout.src}
              alt={hero.cutout.alt}
              width={221}
              height={628}
              priority
              unoptimized
              className="relative h-full w-auto drop-shadow-[0_0_24px_rgba(126,232,176,0.35)]"
            />
            <span className="absolute -right-10 top-[2%] rotate-[6deg] rounded-full border-2 border-slate-900 bg-[#fff8e7] px-3 py-1 font-serif text-lg italic text-slate-900 shadow-[3px_3px_0_#0f172a]">
              that’s me 👋
            </span>
          </div>
        ) : null}

        <CitySkyline
          name="gurgaon"
          className="journey-city pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] w-full"
        />
      </section>

      {/* ---------------- Marquee ---------------- */}
      <div className="relative z-10 -rotate-1 overflow-hidden border-y-2 border-slate-900 bg-[#fff8e7] py-3">
        <div className="marquee flex min-w-full gap-10 whitespace-nowrap px-6">
          {[0, 1, 2].map((k) => (
            <span key={k} aria-hidden={k > 0} className="inline-flex items-center gap-10">
              {marquee.map((m, i) => (
                <span key={m} className="inline-flex items-center gap-10">
                  <span
                    className="inline-flex items-center gap-2 font-serif text-2xl italic"
                    style={{ color: ["#4285F4", "#EA4335", "#F9AB00", "#34A853"][i % 4] }}
                  >
                    {logoFor(m) ? <TechLogo name={logoFor(m)!} size={26} /> : null}
                    {m}
                  </span>
                  <span className="text-slate-900">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- Chapters ---------------- */}
      {chapters.map((ch, i) => {
        const scene = ch.scene ?? (["berlin", "bengaluru", "chandigarh", "jalandhar"] as const).find((n) => n === ch.skyline) ?? null;
        const right = i % 2 === 1;
        const media = mediaFor(ch);
        // Like a stage set: the city fills the lower part of the screen and the card sits on top of it,
        // alternating left and right, so the place and the story are always seen together.
        const cityH = scene ? "h-[max(36vw,260px)] md:h-[min(60vh,max(34vw,300px))]" : "h-[30vh] md:h-[min(46vh,30vw)]";
        return (
          <section
            key={ch.id}
            id={ch.id}
            data-chapter={i}
            className={cn(
              "relative z-10 flex min-h-[100svh] items-start overflow-hidden pt-24 md:pb-[24vh] md:pt-[14vh]",
              scene ? "pb-[max(calc(36vw+24px),280px)]" : "pb-[32vh]",
            )}
          >
            {scene ? (
              <CityScene name={scene} className={cn("pointer-events-none absolute inset-x-0 bottom-0 w-full", cityH)} />
            ) : (
              <CitySkyline name={ch.skyline} className={cn("journey-city pointer-events-none absolute inset-x-0 bottom-0 w-full", cityH)} />
            )}
            {ch.decor && !media.length ? (
              <ChapterDecor decor={ch.decor} side={right ? "left" : "right"} bottom={scene ? "min(60vh, max(34vw, 300px))" : "min(46vh, 30vw)"} />
            ) : null}
            <div
              className={cn(
                "relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:gap-8",
                media.length > 0 && (right ? "md:grid-cols-[minmax(0,1fr)_minmax(0,500px)]" : "md:grid-cols-[minmax(0,500px)_minmax(0,1fr)]"),
              )}
            >
              <Reveal className={cn("w-full md:max-w-[500px]", right && "md:ml-auto", media.length > 0 && right && "md:order-2")}>
                <ChapterCard ch={ch} index={i} />
              </Reveal>
              {media.length ? (
                <div className={cn("min-w-0", right && "md:order-1")}>
                  <MediaStrip items={media} color={ACCENT[ch.accent]} />
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      {/* ---------------- Finale ---------------- */}
      <section data-chapter={FINALE} className="relative z-10 flex min-h-[90svh] items-center">
        <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
            00:00 · The next chapter
          </p>
          <h2 className="mt-6 font-display text-5xl font-bold leading-[1] tracking-tight text-white sm:text-7xl">
            Let’s build what’s{" "}
            <span className="font-serif font-normal italic text-[#7ee8b0]">next.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
            Senior mobile app developer — Android, Kotlin, Compose, video and performance. Roles, talks, mentoring
            or just a hello.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex h-12 items-center rounded-full bg-[#3ddc84] px-7 text-sm font-bold text-[#04140b] shadow-[0_10px_40px_rgba(61,220,132,0.4)] transition-transform hover:-translate-y-0.5"
            >
              {email}
            </a>
            <a
              href="/organization"
              className="inline-flex h-12 items-center rounded-full border border-white/30 px-7 text-sm font-semibold text-white hover:bg-white/10"
            >
              See experience
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Cinematic letterbox intro ---------------- */}
      {intro ? (
        <div className="journey-letterbox" aria-hidden>
          <div className="journey-letterbox-caption">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {intro.route}
            </p>
            <p className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-5xl">{intro.title}</p>
          </div>
        </div>
      ) : null}

      {/* ---------------- HUD: clock + guide ---------------- */}
      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-0 z-30 transition-opacity duration-300",
          hudVisible ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="mx-auto flex max-w-[100rem] items-end justify-between gap-4 p-3 sm:p-6">
          <div className="rounded-2xl border border-white/20 bg-slate-950/70 px-3 py-2 text-white backdrop-blur-md sm:px-4 sm:py-3">
            <p className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 sm:block">
              Kartik’s journey
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-lg font-bold tabular-nums sm:text-2xl">{clockTime}</span>
              <span className="text-xs font-semibold text-white/70">{clockLabel}</span>
            </div>
            <div className="mt-2 flex gap-1">
              {chapters.map((c, i) => (
                <span
                  key={c.id}
                  className="h-1 w-5 rounded-full transition-colors"
                  style={{ background: i <= active || atFinale ? ACCENT[c.accent] : "rgba(255,255,255,0.2)" }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-end gap-2">
            <p
              key={guideText}
              className="journey-bubble mb-10 hidden max-w-[240px] rounded-2xl rounded-br-sm border-2 border-slate-900 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-[4px_4px_0_#0f172a] sm:block"
            >
              {guideText}
            </p>
            <AndroidGuide className="journey-guide h-14 w-14 sm:h-20 sm:w-20 drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
