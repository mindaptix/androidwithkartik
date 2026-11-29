"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { activityTypes, type Activity, type ActivityType } from "@/data/activities";
import { cn } from "@/lib/utils";

/** Filter chips + a centre-line timeline grouped by year. Cards alternate sides on desktop. */
export function ActivityTimeline({ items }: { items: Activity[] }) {
  const [filter, setFilter] = useState<ActivityType | "all">("all");

  const counts = useMemo(() => {
    const c = new Map<ActivityType, number>();
    items.forEach((a) => c.set(a.type, (c.get(a.type) ?? 0) + 1));
    return c;
  }, [items]);

  const visible = filter === "all" ? items : items.filter((a) => a.type === filter);
  const groups = visible.reduce<{ year: string; items: Activity[] }[]>((acc, a) => {
    const last = acc[acc.length - 1];
    if (last && last.year === a.year) last.items.push(a);
    else acc.push({ year: a.year, items: [a] });
    return acc;
  }, []);

  // Alternate sides across the whole visible list, not per year group.
  const position = new Map(visible.map((a, i) => [a.id, i]));

  return (
    <div>
      {/* filters */}
      <div className="flex flex-wrap justify-center gap-2" role="toolbar" aria-label="Filter activities">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")} color="#0f172a">
          All <span className="opacity-50">{items.length}</span>
        </FilterChip>
        {(Object.keys(activityTypes) as ActivityType[])
          .filter((t) => counts.get(t))
          .map((t) => (
            <FilterChip key={t} active={filter === t} onClick={() => setFilter(t)} color={activityTypes[t].color}>
              {activityTypes[t].emoji} {activityTypes[t].label} <span className="opacity-50">{counts.get(t)}</span>
            </FilterChip>
          ))}
      </div>

      {/* timeline */}
      <div className="relative mt-12">
        <div
          aria-hidden
          className="absolute bottom-0 left-5 top-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#34A853] via-white/70 to-white/0 md:left-1/2"
        />
        {groups.map((g) => (
          <div key={g.year} className="relative">
            <div className="relative z-10 mb-6 flex md:justify-center">
              <span className="rounded-full border-2 border-slate-900 bg-white px-4 py-1.5 font-display text-lg font-bold text-slate-900 shadow-[3px_3px_0_#0f172a]">
                {g.year}
              </span>
            </div>
            {/* mobile: one column along the left line */}
            <ol className="space-y-6 pb-10 md:hidden">
              {g.items.map((a) => (
                <li key={a.id} className="activity-in relative pl-14">
                  <Node a={a} className="left-5 -translate-x-1/2" />
                  <ActivityCard a={a} alignRight={false} />
                </li>
              ))}
            </ol>

            {/* desktop: two interleaved columns either side of the centre line */}
            <div className="hidden pb-12 md:grid md:grid-cols-2 md:gap-x-14">
              {[0, 1].map((col) => (
                <ol key={col} className={cn("space-y-8", col === 1 && "pt-28")}>
                  {g.items
                    .filter((a) => (position.get(a.id) ?? 0) % 2 === col)
                    .map((a) => (
                      <li key={a.id} className="activity-in relative">
                        <Node
                          a={a}
                          className={col === 0 ? "right-0 translate-x-[calc(50%+1.75rem)]" : "left-0 -translate-x-[calc(50%+1.75rem)]"}
                        />
                        <ActivityCard a={a} alignRight={col === 0} />
                      </li>
                    ))}
                </ol>
              ))}
            </div>
          </div>
        ))}
        {visible.length === 0 ? <p className="text-center font-semibold text-slate-700">Nothing here yet.</p> : null}
      </div>
    </div>
  );
}

function Node({ a, className }: { a: Activity; className?: string }) {
  const t = activityTypes[a.type];
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-900 text-base shadow-[2px_2px_0_#0f172a]",
        className,
      )}
      style={{ background: t.color }}
    >
      {t.emoji}
    </span>
  );
}

function FilterChip({
  active,
  onClick,
  color,
  children,
}: {
  active: boolean;
  onClick: () => void;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-2 text-sm font-semibold transition-all",
        active
          ? "border-slate-900 text-white shadow-[3px_3px_0_#0f172a]"
          : "border-white/70 bg-white/90 text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-slate-900",
      )}
      style={active ? { background: color } : undefined}
    >
      {children}
    </button>
  );
}

function ActivityCard({ a, alignRight }: { a: Activity; alignRight: boolean }) {
  const t = activityTypes[a.type];
  return (
    <article className="group overflow-hidden rounded-[24px] border border-white/60 bg-white/90 text-left text-slate-900 shadow-[0_24px_60px_rgba(15,20,50,0.25)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
      {a.photo ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={a.photo.src}
            alt={a.photo.alt}
            fill
            quality={90}
            sizes="(max-width: 768px) 90vw, 520px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={a.photo.objectPosition ? { objectPosition: a.photo.objectPosition } : undefined}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span
            className="absolute bottom-3 left-3 rounded-full border-2 border-slate-900 bg-white px-2.5 py-1 text-xs font-bold text-slate-900 shadow-[2px_2px_0_#0f172a]"
          >
            {t.emoji} {t.label}
          </span>
        </div>
      ) : null}
      <div className={cn("p-5 sm:p-6", alignRight && "md:text-right")}>
        <div className={cn("flex flex-wrap items-center gap-2", alignRight && "md:justify-end")}>
          {!a.photo ? (
            <span className="rounded-full px-2.5 py-1 text-xs font-bold text-white" style={{ background: t.color }}>
              {t.emoji} {t.label}
            </span>
          ) : null}
          <span className="font-mono text-xs font-semibold text-slate-500">{a.date}</span>
          {a.upcoming ? (
            <span className="rounded-full border border-[#34A853] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#188038]">
              Upcoming
            </span>
          ) : null}
        </div>
        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-slate-900">{a.title}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {a.org}
          {a.place ? ` · ${a.place}` : ""}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{a.text}</p>
        {a.link ? (
          <a
            href={a.link.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#188038] hover:underline"
          >
            {a.link.label} ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
