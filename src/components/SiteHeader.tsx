import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import { BrandLogo } from "@/components/BrandLogo";

const nav = [
  { href: "/biography", label: "Biography" },
  { href: "/skills", label: "Skills" },
  { href: "/activities", label: "Activities" },
  { href: "/organization", label: "Organization" },
  { href: "/education", label: "Education" },
  { href: "/work", label: "My Work" },
  { href: "/travels", label: "Travels" },
  { href: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 pt-3">
      <Container>
        <div className="flex h-14 items-center justify-between rounded-full border border-white/10 bg-[#0a0e14]/70 pl-2 pr-2 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <BrandLogo />

          <nav className="hidden items-center gap-1 text-sm font-medium text-white/60 xl:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <a
              href={`mailto:${profile.email}`}
              className="btn-primary inline-flex h-10 items-center justify-center gap-2 px-5 text-sm font-semibold transition-transform active:translate-y-[1px]"
            >
              Let’s talk <span aria-hidden>→</span>
            </a>
          </div>

          <div className="xl:hidden">
            <details className="group relative">
              <summary className="cursor-pointer list-none rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10">
                Menu
              </summary>
              <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-white/10 bg-[#0d1219] p-2 shadow-2xl">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-white/70 hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-[var(--accent-ink)]"
                >
                  Contact
                </a>
              </div>
            </details>
          </div>
        </div>
      </Container>
    </header>
  );
}
