import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Prose({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "prose prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-p:text-white/75 prose-li:text-white/75 prose-a:font-semibold prose-a:text-[var(--accent)] prose-a:no-underline hover:prose-a:underline prose-code:text-[var(--accent)] prose-pre:rounded-2xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-black/50",
        className,
      )}
      {...props}
    />
  );
}
