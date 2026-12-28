import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard } from "@/components/journey/StoryUI";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact an Android App Developer",
  description:
    "Talk to Kartik Setia about a mobile app development project, an Android role, speaking or mentoring. Use the form or email kartiksetia@gmail.com.",
  keywords: ["hire Android developer", "contact Android app developer", "mobile app development enquiry"],
});

const elsewhere = [
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: "linkedin" },
  { label: "GitHub", href: siteConfig.links.github, icon: "github-dark" },
  { label: "Instagram · @androidwithkartik", href: siteConfig.links.instagramPro, icon: "instagram" },
  { label: "YouTube · @iamkartiksetia", href: siteConfig.links.youtube, icon: "youtube" },
];

export default function ContactPage() {
  return (
    <StoryShell from={0.82} to={0.99} skyline="gurgaon" guide="Say hi — Kartik reads every message 💌">
      <Container className="pb-8 pt-10 sm:pt-14">
        <StoryCard>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <Kicker n={1} label="Contact" note="Roles · Talks · Mentoring" color="#34A853" />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Let’s talk about your <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">app</span>.
              </h1>
              <p className="max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
                A mobile app to build, an Android role, a talk at your meetup, a hackathon jury, or just a question about Compose — drop a line.
              </p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-4 rounded-3xl border-2 border-slate-900 bg-white p-4 shadow-[5px_5px_0_#0f172a] transition-transform hover:-translate-y-1"
              >
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e6f4ea] ring-1 ring-slate-200">
                  <Image src="/logos/social/mail.svg" alt="" width={28} height={28} unoptimized />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">Email me</span>
                  <span className="block truncate font-display text-lg font-bold text-slate-900 sm:text-xl">{siteConfig.email}</span>
                </span>
                <span className="ml-auto font-bold text-[#188038] transition-transform group-hover:translate-x-1">↗</span>
              </a>

              <ul className="grid gap-2 sm:grid-cols-2">
                {elsewhere.map((e) => (
                  <li key={e.label}>
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-900"
                    >
                      <Image src={`/logos/social/${e.icon}.svg`} alt="" width={18} height={18} unoptimized />
                      <span className="truncate">{e.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 sm:p-7">
              <p className="mb-5 font-display text-xl font-bold text-slate-900">Send a message</p>
              <ContactForm email={siteConfig.email} />
            </div>
          </div>
        </StoryCard>
      </Container>
    </StoryShell>
  );
}
