import { cn } from "@/lib/utils";

const defaultItems = [
  "Android Development",
  "Jetpack Compose",
  "Kotlin",
  "Architecture",
  "Performance",
  "ANR fixes",
  "Play Store releases",
  "CI/CD",
] as const;

const secondaryItems = [
  "CameraX",
  "ExoPlayer",
  "Coroutines",
  "Flow",
  "Dagger2",
  "RxJava",
  "ML Kit",
  "TensorFlow Lite",
] as const;

function Row({
  items,
  reverse,
  className,
}: {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}) {
  const content = (
    <>
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-6">
          <span>{t}</span>
          <span aria-hidden className="opacity-50">
            ✦
          </span>
        </span>
      ))}
    </>
  );
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="relative flex h-12 items-center">
        <div
          className={cn(
            "flex min-w-full items-center gap-6 whitespace-nowrap px-6",
            reverse ? "marquee-reverse" : "marquee",
          )}
        >
          <span className="inline-flex items-center gap-6">{content}</span>
          <span aria-hidden className="inline-flex items-center gap-6">
            {content}
          </span>
          <span aria-hidden className="inline-flex items-center gap-6">
            {content}
          </span>
        </div>
      </div>
    </div>
  );
}

export function MarqueeStrip({
  items = defaultItems,
  className,
}: {
  items?: readonly string[];
  className?: string;
}) {
  return (
    <div className={cn("relative py-6", className)}>
      <Row
        items={items}
        className="-rotate-[1.2deg] bg-[var(--accent)] font-display text-base font-bold text-[var(--accent-ink)] shadow-[0_10px_50px_rgba(61,220,132,0.3)]"
      />
      <Row
        items={secondaryItems}
        reverse
        className="mt-[-6px] rotate-[0.8deg] border-y border-white/10 bg-[#0b1017] font-mono text-sm font-semibold text-white/60"
      />
    </div>
  );
}
