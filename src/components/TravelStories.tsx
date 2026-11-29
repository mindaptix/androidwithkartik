"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FlagCoin } from "@/components/TravelFlags";
import { quizRounds, storyTrips } from "@/data/travelStories";

const SLIDE_MS = 5500;

/* ------------------------------------------------------------------ */
/* Story rings + full-screen viewer                                    */
/* ------------------------------------------------------------------ */

export function TravelStories() {
  const [open, setOpen] = useState<{ t: number; i: number } | null>(null);
  const [seen, setSeen] = useState<Set<string>>(() => new Set());

  const openTrip = (t: number) => {
    setOpen({ t, i: 0 });
    setSeen((prev) => new Set(prev).add(storyTrips[t].id));
  };

  const close = useCallback(() => setOpen(null), []);

  const go = useCallback((dir: 1 | -1) => {
    setOpen((cur) => {
      if (!cur) return cur;
      const trip = storyTrips[cur.t];
      const i = cur.i + dir;
      if (i >= 0 && i < trip.slides.length) return { t: cur.t, i };
      const t = cur.t + dir;
      if (t < 0) return { t: 0, i: 0 };
      if (t >= storyTrips.length) return null;
      setSeen((prev) => new Set(prev).add(storyTrips[t].id));
      return { t, i: dir === 1 ? 0 : storyTrips[t].slides.length - 1 };
    });
  }, []);

  const total = storyTrips.reduce((n, t) => n + t.slides.length, 0);

  return (
    <div>
      <ul className="media-strip -mx-2 flex snap-x gap-4 overflow-x-auto px-2 pb-3 pt-1 sm:gap-6">
        {storyTrips.map((trip, t) => {
          const isSeen = seen.has(trip.id);
          return (
            <li key={trip.id} className="snap-start">
              <button
                type="button"
                onClick={() => openTrip(t)}
                className="group flex w-[86px] flex-col items-center gap-2 sm:w-[104px]"
                aria-label={`Watch ${trip.title} stories`}
              >
                <span className={`story-ring relative block rounded-full p-[3px] ${isSeen ? "story-ring-seen" : ""}`}>
                  <span className="relative block h-[76px] w-[76px] overflow-hidden rounded-full border-[3px] border-white bg-slate-200 sm:h-[92px] sm:w-[92px]">
                    <Image src={trip.cover} alt="" fill sizes="92px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5">
                    <FlagCoin code={trip.code} size={24} className="ring-2 ring-white" />
                  </span>
                </span>
                <span className="text-center text-xs font-bold leading-tight text-slate-800">{trip.label}</span>
                <span className="-mt-1.5 font-mono text-[10px] font-semibold text-slate-400">{trip.slides.length} stories</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs font-semibold text-slate-500">
        Tap a ring · {total} stories · tap the sides to skip, hold to pause
      </p>

      {open ? createPortal(<StoryViewer t={open.t} i={open.i} go={go} close={close} />, document.body) : null}
    </div>
  );
}

function StoryViewer({ t, i, go, close }: { t: number; i: number; go: (d: 1 | -1) => void; close: () => void }) {
  const trip = storyTrips[t];
  const slide = trip.slides[i];
  const [paused, setPaused] = useState(false);
  const downAt = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, close]);

  // preload the next image
  useEffect(() => {
    const next = trip.slides[i + 1] ?? storyTrips[t + 1]?.slides[0];
    if (next) {
      const img = new window.Image();
      img.src = next.src;
    }
  }, [t, i, trip.slides]);

  const onPointerDown = () => {
    downAt.current = Date.now();
    setPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setPaused(false);
    if (Date.now() - downAt.current > 250) return; // it was a hold
    const rect = e.currentTarget.getBoundingClientRect();
    go(e.clientX - rect.left < rect.width * 0.33 ? -1 : 1);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label={trip.title}>
      {/* blurred backdrop of the current photo */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <Image src={slide.src} alt="" fill sizes="100vw" className="scale-110 object-cover blur-3xl" />
      </div>

      <button type="button" onClick={close} className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25" aria-label="Close stories">
        ×
      </button>
      <button type="button" onClick={() => go(-1)} className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25 md:inline-flex" aria-label="Previous story">
        ‹
      </button>
      <button type="button" onClick={() => go(1)} className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25 md:inline-flex" aria-label="Next story">
        ›
      </button>

      <div
        className="relative z-10 aspect-[9/16] h-[min(88vh,820px)] max-w-[94vw] select-none overflow-hidden rounded-3xl bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={() => setPaused(false)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div key={`${t}-${i}`} className="story-kenburns absolute inset-0" style={{ animationPlayState: paused ? "paused" : "running" }}>
          <Image src={slide.src} alt={`${slide.place} — ${slide.line}`} fill priority sizes="460px" quality={90} className="object-cover" draggable={false} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        {/* progress bars */}
        <div className="absolute inset-x-3 top-3 flex gap-1">
          {trip.slides.map((sl, k) => (
            <span key={sl.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {k < i ? <span className="block h-full w-full bg-white" /> : null}
              {k === i ? (
                <span
                  key={`${t}-${i}`}
                  className="story-progress block h-full bg-white"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={() => go(1)}
                />
              ) : null}
            </span>
          ))}
        </div>

        {/* header */}
        <div className="absolute inset-x-3 top-7 flex items-center gap-2.5">
          <span className="relative block h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
            <Image src="/brand/awk-mark.png" alt="" fill sizes="36px" className="object-cover" />
          </span>
          <span className="text-sm font-bold text-white drop-shadow">iamkartiksetia</span>
          <span className="text-xs text-white/70">· {trip.label}</span>
          {paused ? <span className="ml-auto rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Paused</span> : null}
        </div>

        {/* caption */}
        <div key={`cap-${t}-${i}`} className="story-caption absolute inset-x-4 bottom-5">
          <div className="flex items-center gap-2">
            <FlagCoin code={slide.code} size={26} className="ring-2 ring-white" />
            <h3 className="font-display text-3xl font-bold text-white drop-shadow-lg">{slide.place}</h3>
          </div>
          <p className="mt-1.5 text-[15px] leading-snug text-white/90">{slide.line}</p>
          <p className="mt-3 rounded-2xl bg-white/95 px-3.5 py-2.5 text-[13px] leading-snug text-slate-800 shadow-lg">
            <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#EA4335]">Did you know?</span>
            {slide.fact}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Where am I?" quiz                                                  */
/* ------------------------------------------------------------------ */

export function WhereAmIQuiz() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const done = round >= quizRounds.length;
  const q = quizRounds[Math.min(round, quizRounds.length - 1)];

  const pick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setPicked(null);
    setRound((r) => r + 1);
  };
  const restart = () => {
    setPicked(null);
    setScore(0);
    setRound(0);
  };

  if (done) {
    const verdict =
      score === quizRounds.length ? "Perfect — you could be my travel buddy ✈️" : score >= 3 ? "Nice! You’ve got a traveller’s eye 🧭" : "Time to watch the stories again 😄";
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-slate-900 bg-white p-8 text-center shadow-[5px_5px_0_#0f172a]">
        <p className="font-display text-6xl font-bold text-[#EA4335]">
          {score}/{quizRounds.length}
        </p>
        <p className="text-lg font-semibold text-slate-800">{verdict}</p>
        <button type="button" onClick={restart} className="rounded-full border-2 border-slate-900 bg-[#F9AB00] px-5 py-2 text-sm font-bold text-slate-900 shadow-[3px_3px_0_#0f172a] transition-transform hover:-translate-y-0.5">
          Play again
        </button>
      </div>
    );
  }

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[220px_1fr]">
      <div className="polaroid relative mx-auto w-[200px] bg-white p-2 pb-8 shadow-[0_14px_30px_rgba(15,20,50,0.25)] sm:w-[220px]" style={{ ["--tilt" as string]: round % 2 ? "2deg" : "-2deg" }}>
        <div key={q.src} className="story-caption relative aspect-[9/14] overflow-hidden bg-slate-200">
          <Image src={q.src} alt="Guess where this photo was taken" fill sizes="220px" className="object-cover" />
        </div>
        <p className="absolute inset-x-0 bottom-2 text-center font-serif text-sm italic text-slate-500">
          {round + 1} / {quizRounds.length}
        </p>
      </div>

      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">Score {score}</p>
        <p className="mt-1 font-display text-2xl font-bold text-slate-900">Where was this taken?</p>
        <div className="mt-4 grid gap-2.5">
          {q.options.map((opt) => {
            const right = picked && opt === q.answer;
            const wrong = picked === opt && opt !== q.answer;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                disabled={!!picked}
                className={`rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition-all ${
                  right
                    ? "border-[#188038] bg-[#e6f4ea] text-[#188038]"
                    : wrong
                      ? "quiz-shake border-[#EA4335] bg-[#fce8e6] text-[#c5221f]"
                      : "border-slate-900 bg-white text-slate-800 shadow-[3px_3px_0_#0f172a] hover:-translate-y-0.5 disabled:opacity-60 disabled:shadow-none"
                }`}
              >
                {right ? "✓ " : wrong ? "✗ " : ""}
                {opt}
              </button>
            );
          })}
        </div>
        {picked ? (
          <button type="button" onClick={next} className="mt-4 rounded-full bg-slate-900 px-5 py-2 text-sm font-bold text-white transition-transform hover:translate-x-1">
            {round + 1 < quizRounds.length ? "Next photo →" : "See my score →"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
