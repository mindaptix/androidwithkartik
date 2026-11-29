import { cn } from "@/lib/utils";

export function AndroidRobotMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="Android robot illustration"
    >
      <defs>
        <linearGradient id="g" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3DDC84" stopOpacity="1" />
          <stop offset="1" stopColor="#3DDC84" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect x="18" y="28" width="124" height="112" rx="44" fill="url(#g)" />
      <rect x="40" y="56" width="80" height="64" rx="30" fill="#0B0B0F" fillOpacity="0.12" />
      <circle cx="62" cy="84" r="6" fill="#0B0B0F" fillOpacity="0.55" />
      <circle cx="98" cy="84" r="6" fill="#0B0B0F" fillOpacity="0.55" />
      <path
        d="M50 46 L36 28"
        stroke="#3DDC84"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M110 46 L124 28"
        stroke="#3DDC84"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <rect x="30" y="96" width="16" height="44" rx="8" fill="#3DDC84" fillOpacity="0.9" />
      <rect x="114" y="96" width="16" height="44" rx="8" fill="#3DDC84" fillOpacity="0.9" />
    </svg>
  );
}

export function ComposeWave({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-12 w-auto", className)}
      role="img"
      aria-label="Jetpack Compose wave illustration"
    >
      <path
        d="M24 100c52-60 94-76 138-54 44 22 70 58 114 58s72-42 100-70"
        stroke="#3DDC84"
        strokeOpacity="0.85"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M40 116c44-48 78-60 114-44 36 16 58 44 94 44s60-34 86-58"
        stroke="#3DDC84"
        strokeOpacity="0.35"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="316" cy="38" r="10" fill="#3DDC84" fillOpacity="0.8" />
    </svg>
  );
}

export function CodeBracketsMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-6", className)}
      role="img"
      aria-label="Code brackets"
    >
      <path
        d="M18 14l-8 10 8 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 14l8 10-8 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 10l-4 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
