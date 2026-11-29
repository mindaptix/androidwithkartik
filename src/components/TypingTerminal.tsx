"use client";

import { useEffect, useMemo, useState } from "react";
import { TerminalCard } from "@/components/TerminalCard";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

type Line = { dim?: boolean; text: string };

export function TypingTerminal({
  title,
  lines,
  className,
  speedMs = 18,
}: {
  title: string;
  lines: Line[];
  className?: string;
  speedMs?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const fullText = useMemo(() => lines.map((l) => l.text).join("\n"), [lines]);
  const [i, setI] = useState(reduced ? fullText.length : 0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setI((v) => {
        if (v >= fullText.length) return v;
        return v + 1;
      });
    }, speedMs);
    return () => window.clearInterval(id);
  }, [fullText, reduced, speedMs]);

  const typed = fullText.slice(0, i);
  const typedLines = typed.split("\n");

  const rendered: Line[] = lines.map((l, idx) => ({
    dim: l.dim,
    text: typedLines[idx] ?? "",
  }));

  // blinking cursor on last visible line
  if (!reduced && i < fullText.length) {
    const last = Math.min(rendered.length - 1, Math.max(0, typedLines.length - 1));
    rendered[last] = {
      ...rendered[last],
      text: `${rendered[last].text}\u2588`,
    };
  }

  return <TerminalCard title={title} lines={rendered} className={className} />;
}

