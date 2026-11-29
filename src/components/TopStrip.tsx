import Link from "next/link";
import { Container } from "@/components/Container";

export function TopStrip() {
  return (
    <div className="relative z-10 border-b border-white/[0.06] bg-black/60">
      <Container className="flex h-9 items-center justify-end font-mono text-[11px] font-medium text-white/55">
        <Link href="/blog" className="font-semibold text-[var(--accent)] hover:text-white">
          Read updates →
        </Link>
      </Container>
    </div>
  );
}
