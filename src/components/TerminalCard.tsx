import { cn } from "@/lib/utils";

export function TerminalCard({
  title = "terminal",
  lines,
  className,
}: {
  title?: string;
  lines: { dim?: boolean; text: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-[#0f1115] shadow-[0_18px_70px_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_25%_10%,rgba(61,220,132,0.35),transparent_55%),radial-gradient(circle_at_90%_90%,rgba(61,220,132,0.20),transparent_55%)]" />
      <div className="relative border-b border-white/10 px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <p className="font-mono text-xs font-semibold text-white/60">{title}</p>
        </div>
      </div>
      <pre className="relative p-5 font-mono text-[12px] leading-6 text-white/80">
        {lines.map((l, idx) => (
          <div key={idx} className={cn(l.dim && "text-white/45")}>
            {l.text}
          </div>
        ))}
      </pre>
    </div>
  );
}
