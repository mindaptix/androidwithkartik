"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

function Chip({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1219]/85 px-3.5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur">
      <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/50">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
        {label}
      </p>
      <p className="mt-0.5 font-display text-sm font-bold tracking-tight text-white">{text}</p>
    </div>
  );
}

export function FloatingHeroIcons({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty("--px", String(dx));
      el.style.setProperty("--py", String(dy));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute inset-0 hidden sm:block",
        !reduced &&
          "[transform:translate3d(calc(var(--px,0)*10px),calc(var(--py,0)*10px),0)] transition-transform duration-200",
        className,
      )}
      aria-hidden
    >
      <div className="floaty absolute -left-8 top-16" style={{ animationDelay: "0ms" }}>
        <Chip label="Android" text="Jetpack Compose" color="#3ddc84" />
      </div>
      <div className="floaty absolute -right-6 top-1/3" style={{ animationDelay: "600ms" }}>
        <Chip label="Kotlin" text="Coroutines + Flow" color="#b08cff" />
      </div>
      <div className="floaty absolute -left-4 bottom-24" style={{ animationDelay: "1200ms" }}>
        <Chip label="Media" text="CameraX · ExoPlayer" color="#6aa8ff" />
      </div>
    </div>
  );
}
