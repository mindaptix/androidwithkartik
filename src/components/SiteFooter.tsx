import Link from "next/link";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site";
import { BrandLogo } from "@/components/BrandLogo";

const nav = [
  { href: "/services", label: "App development services" },
  { href: "/services/hire-mobile-app-developer", label: "Hire a mobile app developer" },
  { href: "/biography", label: "Biography" },
  { href: "/skills", label: "Skills" },
  { href: "/activities", label: "Activities" },
  { href: "/organization", label: "Organization" },
  { href: "/education", label: "Education" },
  { href: "/work", label: "My Work" },
  { href: "/travels", label: "Travels" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  // Keep this stable for prerendering (Next.js disallows `new Date()` during build).
  const year = 2026;
  const links = [
    siteConfig.links.github ? { href: siteConfig.links.github, label: "GitHub" } : null,
    siteConfig.links.linkedin ? { href: siteConfig.links.linkedin, label: "LinkedIn" } : null,
    siteConfig.links.twitter ? { href: siteConfig.links.twitter, label: "Twitter" } : null,
    { href: siteConfig.links.instagramPro, label: "Instagram · AndroidWithKartik" },
    { href: siteConfig.links.instagram, label: "Instagram · Personal" },
    { href: siteConfig.links.youtube, label: "YouTube · Travel" },
  ].filter(Boolean) as Array<{ href: string; label: string }>;

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[var(--dark)] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,220,132,0.18),transparent_60%)] blur-2xl" />

      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div className="space-y-4">
            <BrandLogo size="lg" showDomain />
            <p className="max-w-md text-sm leading-relaxed text-white/60">
              Senior mobile app developer (Android, Kotlin, Jetpack Compose) focused on performance,
              stability, and pragmatic architecture.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex text-sm font-semibold text-[var(--accent)] hover:underline hover:underline-offset-4"
            >
              {siteConfig.email}
            </a>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/40">
              Pages
            </p>
            <ul className="mt-4 space-y-2 text-sm font-medium text-white/70">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/40">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2 text-sm font-medium text-white/70">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-white">
                    {l.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <Link href="/rss.xml" className="hover:text-white">
                  RSS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="ghost-word mt-14 select-none text-center text-[18vw] md:text-[11rem]"
        >
          KARTIK
        </p>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} Kartik Setia · {siteConfig.domain}. All rights reserved.
          </span>
          <span>Built with Next.js · Kotlin at heart</span>
        </div>
      </Container>
    </footer>
  );
}
