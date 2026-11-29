"use client";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function AnimatedAndroidRobot({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className={cn("relative", className)} aria-hidden>
      <svg
        viewBox="0 0 240 240"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-20 w-20 text-[var(--accent)]", !reduced && "android-robot")}
        role="img"
        aria-label="Animated Android robot"
      >
        <defs>
          <linearGradient id="a" x1="20" y1="10" x2="220" y2="230" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3DDC84" stopOpacity="1" />
            <stop offset="1" stopColor="#3DDC84" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* antennas */}
        <g className={!reduced ? "android-robot-ant" : undefined}>
          <path d="M78 44 L58 20" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
          <path d="M162 44 L182 20" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
        </g>

        {/* head */}
        <path
          d="M58 96c0-36 28-62 62-62s62 26 62 62v10H58V96z"
          fill="url(#a)"
          stroke="rgba(0,0,0,0.08)"
        />

        {/* eyes */}
        <g className={!reduced ? "android-robot-eyes" : undefined}>
          <circle cx="96" cy="82" r="9" fill="rgba(11,11,15,0.55)" />
          <circle cx="144" cy="82" r="9" fill="rgba(11,11,15,0.55)" />
        </g>

        {/* body */}
        <rect
          x="54"
          y="106"
          width="132"
          height="104"
          rx="48"
          fill="url(#a)"
          stroke="rgba(0,0,0,0.08)"
        />

        {/* arms */}
        <g className={!reduced ? "android-robot-wave" : undefined}>
          <rect x="26" y="118" width="26" height="88" rx="13" fill="currentColor" opacity="0.88" />
          <rect x="188" y="118" width="26" height="88" rx="13" fill="currentColor" opacity="0.88" />
        </g>
      </svg>
    </div>
  );
}

