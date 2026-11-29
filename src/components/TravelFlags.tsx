import type { ReactNode } from "react";

/**
 * Countries visited, shown as round flag "coins" under the header (no visible text).
 * Flags are simple SVGs in a 36×36 square, cropped to a circle by the wrapper,
 * because emoji flags don't render on Windows.
 */

export type Code = "in" | "gb" | "sg" | "th" | "my" | "it" | "sco" | "pl" | "de" | "ch";

export const COUNTRIES: { code: Code; name: string }[] = [
  { code: "in", name: "India" },
  { code: "gb", name: "United Kingdom" },
  { code: "sg", name: "Singapore" },
  { code: "th", name: "Thailand" },
  { code: "my", name: "Malaysia" },
  { code: "it", name: "Italy" },
  { code: "sco", name: "Scotland" },
  { code: "pl", name: "Poland" },
  { code: "de", name: "Germany" },
  { code: "ch", name: "Switzerland" },
];

function star(cx: number, cy: number, points: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const FLAGS: Record<Code, ReactNode> = {
  in: (
    <>
      <rect width="36" height="12" fill="#FF9933" />
      <rect y="12" width="36" height="12" fill="#fff" />
      <rect y="24" width="36" height="12" fill="#138808" />
      <circle cx="18" cy="18" r="4.4" fill="none" stroke="#000080" strokeWidth="0.9" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (Math.PI * i) / 12;
        const dx = (4.2 * Math.cos(a)).toFixed(2);
        const dy = (4.2 * Math.sin(a)).toFixed(2);
        return <line key={i} x1={18 - +dx} y1={18 - +dy} x2={18 + +dx} y2={18 + +dy} stroke="#000080" strokeWidth="0.4" />;
      })}
    </>
  ),
  gb: (
    <>
      <rect width="36" height="36" fill="#012169" />
      <path d="M0 0L36 36M36 0L0 36" stroke="#fff" strokeWidth="7" />
      <path d="M0 0L36 36M36 0L0 36" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M18 0V36M0 18H36" stroke="#fff" strokeWidth="11" />
      <path d="M18 0V36M0 18H36" stroke="#C8102E" strokeWidth="6.5" />
    </>
  ),
  sg: (
    <>
      <rect width="36" height="18" fill="#EF3340" />
      <rect y="18" width="36" height="18" fill="#fff" />
      <circle cx="11" cy="9.5" r="6" fill="#fff" />
      <circle cx="13.4" cy="9.5" r="5.6" fill="#EF3340" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        return (
          <polygon
            key={i}
            points={star(+(16 + 3.2 * Math.cos(a)).toFixed(2), +(9.5 + 3.2 * Math.sin(a)).toFixed(2), 5, 1.1, 0.45)}
            fill="#fff"
          />
        );
      })}
    </>
  ),
  th: (
    <>
      <rect width="36" height="36" fill="#A51931" />
      <rect y="6" width="36" height="24" fill="#F4F5F8" />
      <rect y="12" width="36" height="12" fill="#2D2A4A" />
    </>
  ),
  my: (
    <>
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} y={(i * 36) / 14} width="36" height={36 / 14 + 0.05} fill={i % 2 === 0 ? "#CC0001" : "#fff"} />
      ))}
      <rect width="20" height={(8 * 36) / 14} fill="#010066" />
      <circle cx="8" cy="10.3" r="6" fill="#FFCC00" />
      <circle cx="9.7" cy="10.3" r="5" fill="#010066" />
      <polygon points={star(15.4, 10.3, 14, 3.8, 1.7)} fill="#FFCC00" />
    </>
  ),
  it: (
    <>
      <rect width="12" height="36" fill="#009246" />
      <rect x="12" width="12" height="36" fill="#fff" />
      <rect x="24" width="12" height="36" fill="#CE2B37" />
    </>
  ),
  sco: (
    <>
      <rect width="36" height="36" fill="#005EB8" />
      <path d="M0 0L36 36M36 0L0 36" stroke="#fff" strokeWidth="6.5" />
    </>
  ),
  pl: (
    <>
      <rect width="36" height="18" fill="#fff" />
      <rect y="18" width="36" height="18" fill="#DC143C" />
    </>
  ),
  de: (
    <>
      <rect width="36" height="12" fill="#000" />
      <rect y="12" width="36" height="12" fill="#DD0000" />
      <rect y="24" width="36" height="12" fill="#FFCE00" />
    </>
  ),
  ch: (
    <>
      <rect width="36" height="36" fill="#DA291C" />
      <rect x="14.5" y="7" width="7" height="22" fill="#fff" />
      <rect x="7" y="14.5" width="22" height="7" fill="#fff" />
    </>
  ),
};

/** A single round flag "coin". */
export function FlagCoin({ code, size = 36, className }: { code: Code; size?: number; className?: string }) {
  const name = COUNTRIES.find((c) => c.code === code)?.name ?? code;
  return (
    <span className={`block overflow-hidden rounded-full ${className ?? ""}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={name}>
        {FLAGS[code]}
        <ellipse cx="13" cy="9" rx="13" ry="7" fill="#fff" opacity="0.16" />
      </svg>
    </span>
  );
}

function Plane() {
  return (
    <svg viewBox="0 0 24 24" className="travel-plane h-5 w-5 text-[var(--accent)]" aria-hidden>
      <path
        fill="currentColor"
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
        transform="rotate(90 12 12)"
      />
    </svg>
  );
}

export function TravelFlags() {
  return (
    <div className="relative z-10 mt-4 flex justify-center px-4">
      <div className="travel-bar flex items-center gap-3 rounded-full border border-white/10 bg-[#0a0e14]/60 py-1.5 pl-3 pr-2 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <Plane />
        <span aria-hidden className="h-px w-6 border-t-2 border-dashed border-white/25" />
        <ul aria-label="Countries I have travelled to" className="group flex items-center">
          {COUNTRIES.map((c, i) => (
            <li
              key={c.code}
              className="travel-flag relative -ml-2 transition-[margin] duration-300 first:ml-0 hover:z-10 group-hover:ml-1 group-hover:first:ml-0"
              style={{ animationDelay: `${0.25 + i * 0.07}s, ${i * 0.18}s` }}
            >
              <span className="block h-8 w-8 overflow-hidden rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.45)] ring-2 ring-[#0a0e14] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-125 hover:ring-white/80 sm:h-9 sm:w-9">
                <svg viewBox="0 0 36 36" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={c.name}>
                  {FLAGS[c.code]}
                  {/* soft gloss so the flags read as coins */}
                  <ellipse cx="13" cy="9" rx="13" ry="7" fill="#fff" opacity="0.16" />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
