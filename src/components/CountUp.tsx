"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function CountUp({ value, durationMs = 900 }: { value: number; durationMs?: number }) {
  const reduced = usePrefersReducedMotion();
  const [v, setV] = useState(reduced ? value : 0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = (t: number) => {
      if (start.current == null) start.current = t;
      const p = Math.min(1, (t - start.current) / durationMs);
      // material-ish easing (fast out, slow in)
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(value * eased));
      if (p < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [durationMs, reduced, value]);

  return <>{v}</>;
}

