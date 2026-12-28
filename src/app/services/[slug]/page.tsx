import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { ServiceFaq } from "@/components/ServiceFaq";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard } from "@/components/journey/StoryUI";
import { servicePages } from "@/data/services";
import { breadcrumbLd, JsonLd, pageMetadata, PERSON_ID } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  if (!s) return {};
  return pageMetadata({ path: `/services/${slug}`, title: s.title, description: s.description, keywords: s.keywords });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  if (!s) notFound();

  return (
    <StoryShell from={0.35} to={0.75} skyline="gurgaon" guide="Questions? Just ask 💬">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            description: s.description,
            url: `${siteConfig.url}/services/${slug}`,
            provider: { "@id": PERSON_ID },
          },
          breadcrumbLd([
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${slug}` },
          ]),
        ]}
      />
      <Container className="max-w-4xl space-y-8 pb-8 pt-10 sm:pt-14">
        <StoryCard>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Kicker n={1} label="Services" color={s.color} />
            <Link href="/services" className="text-sm font-bold text-[#188038] hover:underline">
              ← All services
            </Link>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {s.h1} <span className="font-serif text-[1.1em] font-normal italic" style={{ color: s.color }}>{s.accent}</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{s.intro}</p>
          <Link href="/contact" className="mt-6 inline-flex h-12 items-center rounded-full border-2 border-slate-900 bg-[#188038] px-6 text-sm font-bold text-white shadow-[4px_4px_0_#0f172a]">
            Tell me about your app →
          </Link>
        </StoryCard>

        <StoryCard className="space-y-8">
          {s.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-display text-2xl font-bold tracking-tight">{sec.heading}</h2>
              {sec.text ? <p className="mt-2 leading-relaxed text-slate-600">{sec.text}</p> : null}
              {sec.points ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
                  {sec.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <p className="text-sm font-semibold">
            Related:{" "}
            <Link href={s.reading.href} className="text-[#188038] hover:underline">
              {s.reading.label}
            </Link>
            {" · "}
            <Link href="/work" className="text-[#188038] hover:underline">
              Apps I’ve built
            </Link>
          </p>
        </StoryCard>

        <ServiceFaq faqs={s.faqs} />
      </Container>
    </StoryShell>
  );
}
