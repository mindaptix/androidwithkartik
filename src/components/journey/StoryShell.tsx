"use client";

import { useEffect, useRef, useState } from "react";
import { AndroidGuide, Sky, skyAt } from "@/components/journey/JourneyStory";
import { CitySkyline } from "@/components/journey/Skylines";
import type { Skyline } from "@/data/journey";

/**
 * Wraps a sub-page in the home page's look: the scroll-driven sky (stars, moon,
 * sun, clouds), a city skyline at the bottom and Droidy with a speech bubble.
 * `from` / `to` pick which slice of the day (0 = night … 1 = night) the page scrolls through.
 */
export function StoryShell({
  from,
  to,
  skyline,
  guide,
  children,
}: {
  from: number;
  to: number;
  skyline: Skyline;
  guide?: string;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const [guideVisible, setGuideVisible] = useState(true);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      const sky = skyRef.current;
      if (!root || !sky) return;
      const r = root.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const local = Math.min(1, Math.max(0, -r.top / total));
      const p = from + (to - from) * local;
      const c = skyAt(p);
      sky.style.setProperty("--sky-top", c.top);
      sky.style.setProperty("--sky-bottom", c.bottom);
      sky.style.setProperty("--night", c.night.toFixed(3));
      root.style.setProperty("--city", c.city);
      root.style.setProperty("--night", c.night.toFixed(3));
      const t = Math.min(1, Math.max(0, (p - 0.14) / 0.66));
      sky.style.setProperty("--sun-x", `${10 + t * 80}%`);
      sky.style.setProperty("--sun-y", `${72 - Math.sin(t * Math.PI) * 56}%`);
      sky.style.setProperty("--sun-o", String(p > 0.12 && p < 0.84 ? 1 - c.night : 0));
      // Hide Droidy once the footer comes into view.
      setGuideVisible(r.bottom > window.innerHeight * 0.75);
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
  }, [from, to]);

  return (
    <div ref={rootRef} className="journey relative">
      <Sky skyRef={skyRef} />
      <div className="relative z-10">{children}</div>
      <div className="relative z-10 h-[24vh] min-h-[160px]">
        <CitySkyline name={skyline} className="journey-city pointer-events-none absolute inset-x-0 bottom-0 h-full w-full" />
      </div>
      {guide ? (
        <div
          className={`pointer-events-none fixed bottom-0 right-0 z-30 flex items-end gap-2 p-3 transition-opacity duration-300 sm:p-6 ${guideVisible ? "opacity-100" : "opacity-0"}`}
        >
          <p className="journey-bubble mb-10 hidden max-w-[240px] rounded-2xl rounded-br-sm border-2 border-slate-900 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-[4px_4px_0_#0f172a] sm:block">
            {guide}
          </p>
          <AndroidGuide className="journey-guide h-14 w-14 drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] sm:h-20 sm:w-20" />
        </div>
      ) : null}
    </div>
  );
}
