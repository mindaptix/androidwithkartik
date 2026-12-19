import Image from "next/image";

/** Real conference badges, photographed and kept since 2017. QR codes are blurred. */
const badges = [
  { src: "/badges/devfest-chandigarh-2026.jpg", title: "DevFest Chandigarh", sub: "19 Dec 2026 · Speaker", color: "#34A853", w: 597, h: 900 },
  { src: "/badges/gdd-india-2017.jpg", title: "Google Developer Days", sub: "India · 2017", color: "#4285F4", w: 638, h: 900 },
  { src: "/badges/droidcon-london-2019.jpg", title: "Droidcon London", sub: "24–25 Oct 2019", color: "#7AC143", w: 640, h: 900 },
  { src: "/badges/suez-innovation-day-2024.jpg", title: "SUEZ Innovation Day", sub: "Coimbatore · Oct 2024", color: "#1e3a8a", w: 541, h: 900 },
  { src: "/badges/droidcon-london-2024-team.jpg", title: "Droidcon London", sub: "31 Oct – 1 Nov 2024 · Team", color: "#34A853", w: 731, h: 900 },
  { src: "/badges/nextapp-berlin-2026.jpg", title: "next.app · Droidcon Berlin", sub: "7–9 Oct 2026 · Team", color: "#d946ef", w: 892, h: 900 },
  { src: "/badges/droidcon-india-2026.jpg", title: "Droidcon India", sub: "Bengaluru · 2026 · Team", color: "#2563eb", w: 653, h: 900 },
  { src: "/badges/irc-league-organizer.jpg", title: "IRC League", sub: "Organizer", color: "#d4a017", w: 619, h: 900 },
];

export function LanyardWall() {
  return (
    <div className="relative mt-8">
      {/* the rope */}
      <div className="pointer-events-none absolute inset-x-0 top-2 h-3 rounded-full bg-[repeating-linear-gradient(90deg,#334155_0_10px,#475569_10px_20px)] shadow-[0_3px_6px_rgba(15,20,50,0.25)]" />
      <ul className="media-strip relative flex snap-x gap-5 overflow-x-auto px-4 pb-8 pt-0 sm:gap-6">
        {badges.map((b, i) => (
          <li key={b.src} className="snap-start">
            <button
              type="button"
              className="lanyard group relative flex w-[150px] flex-col items-center outline-none sm:w-[160px]"
              style={{ animationDelay: `${-i * 0.7}s`, ["--swing" as string]: `${[3, -2.5, 2, -3, 2.5, -2, 3, -2.5][i]}deg` }}
              aria-label={`${b.title}, ${b.sub}`}
            >
              {/* strap */}
              <span className="block h-10 w-3 rounded-b-sm" style={{ background: b.color }} />
              <span className="-mt-1 block h-4 w-4 rounded-full border-[3px] border-slate-400 bg-transparent" />
              <span
                className="relative -mt-1 block w-full overflow-hidden rounded-xl bg-white p-1 shadow-[0_14px_28px_rgba(15,20,50,0.28)] ring-1 ring-slate-900/10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                style={{ aspectRatio: `${b.w} / ${b.h}` }}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-lg">
                  <Image src={b.src} alt={`${b.title} badge — ${b.sub}`} fill sizes="160px" className="object-cover" />
                </span>
              </span>
              <span className="mt-3 rounded-full border-2 border-slate-900 bg-white px-3 py-1 text-center text-[11px] font-bold leading-tight text-slate-800 shadow-[2px_2px_0_#0f172a] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#fff7d6]">
                {b.title}
                <span className="block font-mono text-[9px] font-semibold text-slate-500">{b.sub}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
