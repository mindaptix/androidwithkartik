import Image from "next/image";
import type { ChapterDecor as Decor } from "@/data/journey";
import { cn } from "@/lib/utils";
import { TechLogo, logoFor } from "@/components/TechLogo";

/**
 * Fills the empty half beside a chapter card:
 *  - a huge outlined word that drifts sideways while scrolling,
 *  - a conference badge on a lanyard that drops in and sways (event chapters),
 *  - comic-style stickers floating at different parallax speeds.
 * Scroll effects use CSS scroll-driven animations (see `.decor-*` in globals.css);
 * browsers without support simply show the static layout.
 */

const ROLE_COLOR: Record<NonNullable<Decor["badge"]>["role"], string> = {
  TEAM: "#34a853",
  SPEAKER: "#ea4335",
  JUDGE: "#4285f4",
  ATTENDEE: "#5f6368",
};

// Sticker spots (relative to the empty half). With a badge in the middle, keep to the sides.
const SPOTS_WITH_BADGE = [
  { top: "14%", left: "6%", speed: 1.2, tilt: -8 },
  { top: "48%", left: "2%", speed: 0.6, tilt: 6 },
  { top: "22%", left: "76%", speed: 0.9, tilt: 9 },
  { top: "58%", left: "74%", speed: 1.4, tilt: -5 },
  { top: "80%", left: "38%", speed: 0.8, tilt: 4 },
];
const SPOTS_FREE = [
  { top: "12%", left: "14%", speed: 1.2, tilt: -8 },
  { top: "40%", left: "56%", speed: 0.7, tilt: 7 },
  { top: "62%", left: "10%", speed: 1.0, tilt: 5 },
  { top: "20%", left: "70%", speed: 1.5, tilt: -6 },
  { top: "78%", left: "50%", speed: 0.9, tilt: -3 },
];

// Deterministic 7×7 "QR" pattern.
const QR = Array.from({ length: 49 }, (_, i) => (i * 7 + ((i * i) % 11)) % 3 !== 0);

function Badge({ badge }: { badge: NonNullable<Decor["badge"]> }) {
  const role = ROLE_COLOR[badge.role];
  return (
    <div className="decor-drop absolute left-1/2 top-0 -translate-x-1/2">
      <div className="decor-swing flex flex-col items-center">
        {/* lanyard strap */}
        <div
          className="relative flex h-[24vh] w-6 justify-center overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
          style={{ background: `linear-gradient(180deg, ${badge.from}, ${badge.to})` }}
        >
          <span className="whitespace-nowrap font-mono text-[9px] font-bold uppercase tracking-[0.3em] text-white/85 [writing-mode:vertical-rl]">
            {`${badge.event} · ${badge.event} · ${badge.event} · ${badge.event}`}
          </span>
        </div>
        {/* clip */}
        <div className="-mt-1 h-5 w-9 rounded-md border-2 border-slate-400 bg-gradient-to-b from-slate-100 to-slate-300 shadow" />
        {/* card */}
        <div className="-mt-1 w-[210px] overflow-hidden rounded-2xl bg-white text-slate-900 shadow-[0_24px_60px_rgba(10,15,40,0.35)] ring-1 ring-black/5">
          <div className="relative px-4 pb-3 pt-5" style={{ background: `linear-gradient(120deg, ${badge.from}, ${badge.to})` }}>
            <span className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/70" />
            <p className="flex items-center gap-1.5 font-display text-xl font-bold leading-none text-white">
              {logoFor(badge.event) ? <TechLogo name={logoFor(badge.event)!} size={22} /> : null}
              {badge.event}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-white/85">{badge.sub}</p>
          </div>
          <div className="flex items-center gap-3 px-4 pt-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow">
              <Image src="/kartik-setia.png" alt="" fill sizes="56px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg font-bold leading-tight">Kartik Setia</p>
              <p className="truncate text-[11px] font-semibold text-slate-500">Vyntelligence</p>
              <p className="truncate text-[10px] text-slate-400">Sr. Software Engineer</p>
            </div>
          </div>
          <div className="flex items-end justify-between px-4 pb-3 pt-3">
            <div className="grid grid-cols-7 gap-[2px]">
              {QR.map((on, i) => (
                <span key={i} className={cn("h-[5px] w-[5px]", on ? "bg-slate-900" : "bg-transparent")} />
              ))}
            </div>
            <span className="font-mono text-[9px] text-slate-400">#AndroidDev</span>
          </div>
          <div className="py-1.5 text-center font-mono text-xs font-bold tracking-[0.3em] text-white" style={{ background: role }}>
            {badge.role}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChapterDecor({
  decor,
  side,
  bottom,
}: {
  decor: Decor;
  side: "left" | "right";
  /** CSS length reserved at the bottom for the skyline / scene. */
  bottom: string;
}) {
  const spots = decor.badge ? SPOTS_WITH_BADGE : SPOTS_FREE;
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 hidden w-1/2 md:block",
        side === "left" ? "left-0" : "right-0",
      )}
      style={{ bottom }}
    >
      <p
        className={cn(
          "decor-ghost ghost-word absolute top-[34%] whitespace-nowrap text-[8.5vw] leading-none",
          side === "left" ? "left-[4%]" : "right-[4%]",
        )}
      >
        {decor.ghost}
      </p>

      {decor.badge ? <Badge badge={decor.badge} /> : null}

      {decor.stickers.slice(0, spots.length).map((st, i) => {
        const spot = spots[i];
        return (
          <div
            key={`${st.logo ?? st.emoji}-${i}`}
            className="decor-par absolute"
            style={{ top: spot.top, left: spot.left, ["--speed" as string]: spot.speed }}
          >
            <div
              className="decor-bob"
              style={{ ["--tilt" as string]: `${spot.tilt}deg`, animationDelay: `${i * -0.9}s` }}
            >
              <div className="flex items-center gap-2 rounded-2xl border-2 border-slate-900 bg-white px-3 py-2 shadow-[4px_4px_0_#0f172a]">
                {st.logo ? (
                  <TechLogo name={st.logo} size={30} />
                ) : (
                  <span className="text-3xl leading-none">{st.emoji}</span>
                )}
                {st.label ? (
                  <span className="whitespace-nowrap font-serif text-lg italic text-slate-800">{st.label}</span>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
