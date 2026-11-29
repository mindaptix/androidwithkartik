import { cn } from "@/lib/utils";

/** White glass card used across the story-themed pages (same as the home chapter cards). */
export function StoryCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <section
      className={cn(
        "relative rounded-[28px] border border-white/60 bg-white/85 p-6 text-slate-900 shadow-[0_30px_80px_rgba(15,20,50,0.25)] backdrop-blur-md sm:p-8",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Numbered kicker row: ● 01  Label  · NOTE */
export function Kicker({ n, label, note, color }: { n: number; label: string; note?: string; color: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
        style={{ background: color }}
      >
        {String(n).padStart(2, "0")}
      </span>
      <span className="text-sm font-bold">{label}</span>
      {note ? (
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">{note}</span>
      ) : null}
    </div>
  );
}

/** Cream marquee strip with colourful italic words (as on the home page). */
export function WordStrip({ words }: { words: string[] }) {
  const colors = ["#4285F4", "#EA4335", "#F9AB00", "#34A853"];
  return (
    <div className="relative z-10 -rotate-1 overflow-hidden border-y-2 border-slate-900 bg-[#fff8e7] py-3">
      <div className="marquee flex min-w-full gap-10 whitespace-nowrap px-6">
        {[0, 1, 2].map((k) => (
          <span key={k} aria-hidden={k > 0} className="inline-flex items-center gap-10">
            {words.map((w, i) => (
              <span key={w} className="inline-flex items-center gap-10">
                <span className="font-serif text-2xl italic" style={{ color: colors[i % colors.length] }}>
                  {w}
                </span>
                <span className="text-slate-900">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
