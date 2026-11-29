import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function IconBadge({
  label,
  icon,
  className,
}: {
  label: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "pill inline-flex items-center gap-2 py-1 pl-1 pr-3 text-xs font-semibold text-white/80",
        className,
      )}
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
        {icon ?? (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
            <path
              d="M12 3l2.6 5.4L20 9.2l-4 3.9.9 5.8L12 16.9 7.1 18.9 8 13.1 4 9.2l5.4-.8L12 3z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label}
    </span>
  );
}
