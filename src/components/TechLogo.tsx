import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Small tech logos shown next to words like Kotlin, Compose, Java, Android, Droidcon.
 * Files live in /public/logos (Kotlin, Compose and Android are devicon-style SVGs from
 * the LPU talk assets; Java and Droidcon are simple stand-ins until official files are added).
 */

export type LogoKey = "kotlin" | "compose" | "java" | "android" | "droidcon";

const LABEL: Record<LogoKey, string> = {
  kotlin: "Kotlin",
  compose: "Jetpack Compose",
  java: "Java",
  android: "Android",
  droidcon: "droidcon",
};

/** Pick the logo for a piece of text ("Kotlin Flow" → kotlin, "Droidcon India" → droidcon). */
export function logoFor(text: string): LogoKey | null {
  const t = text.toLowerCase();
  if (t.includes("droidcon")) return "droidcon";
  if (t.includes("compose")) return "compose";
  if (t.includes("kotlin")) return "kotlin";
  if (/\bjava\b/.test(t) && !t.includes("javascript")) return "java";
  if (t.includes("android")) return "android";
  return null;
}

export function TechLogo({
  name,
  size = 16,
  className,
}: {
  name: LogoKey;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`/logos/${name}.svg`}
      alt={`${LABEL[name]} logo`}
      width={size}
      height={size}
      unoptimized
      className={cn("inline-block shrink-0 align-[-0.15em]", className)}
    />
  );
}

/** Text with its logo in front, when one matches. */
export function WithLogo({ text, size = 16, className }: { text: string; size?: number; className?: string }) {
  const key = logoFor(text);
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      {key ? <TechLogo name={key} size={size} /> : null}
      {text}
    </span>
  );
}
