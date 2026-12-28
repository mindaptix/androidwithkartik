import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";

function getPortraitSrc(): string | null {
  const candidates = ["kartik-setia.png", "kartik-setia.jpg", "kartik-setia.jpeg"];
  for (const file of candidates) {
    const abs = path.join(process.cwd(), "public", file);
    if (fs.existsSync(abs)) return `/${file}`;
  }
  return null;
}

export function PortraitCard({
  className,
  caption = "Kartik Setia",
}: {
  className?: string;
  caption?: string;
}) {
  const src = getPortraitSrc();

  return (
    <div
      data-portrait-state={src ? "portrait" : "placeholder"}
      className={cn("card-glow group relative p-[1px] shadow-[0_30px_80px_rgba(0,0,0,0.6)]", className)}
    >
      <div className="relative overflow-hidden rounded-[21px] p-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <p className="font-mono text-[11px] font-semibold text-white/50">MainActivity.kt</p>
        </div>

        <div className="mt-3 overflow-hidden rounded-2xl bg-[#111820] ring-1 ring-white/10">
          <div className="relative aspect-[4/5] w-full">
            {src ? (
              <Image
                src={src}
                alt={`${caption} portrait`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f151d] to-[#0b2a1a]" />
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold text-white">{caption}</p>
                <p className="text-xs font-medium text-white/70">Senior Mobile App Developer</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/15 backdrop-blur">
                <span className="live-dot" aria-hidden /> Available
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-black/40 px-4 py-3 font-mono text-[12px] font-medium ring-1 ring-white/10">
          <span className="text-[var(--violet)]">class</span>{" "}
          <span className="text-white">Kartik</span>
          <span className="text-white/40"> : </span>
          <span className="text-[var(--blue)]">AndroidEngineer</span>
          <span className="text-white/40">(</span>
          <span className="text-[var(--amber)]">years</span>
          <span className="text-white/40"> = </span>
          <span className="text-[var(--accent)]">10</span>
          <span className="text-white/40">)</span>
        </div>
      </div>
    </div>
  );
}
