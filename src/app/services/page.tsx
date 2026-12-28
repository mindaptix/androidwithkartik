import Link from "next/link";
import { Container } from "@/components/Container";
import { ServiceFaq } from "@/components/ServiceFaq";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { servicePages, servicesHubFaqs } from "@/data/services";
import { breadcrumbLd, JsonLd, pageMetadata, PERSON_ID } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/services",
  title: "Mobile App Development Services",
  description:
    "Mobile app development services by Kartik Setia, a senior mobile app developer with 10+ years of experience. Android, Kotlin Multiplatform, Compose and app performance.",
  keywords: [
    "mobile app development services",
    "mobile app development",
    "Android app development services",
    "mobile app developer India",
    "hire mobile app developer",
  ],
});

export default function ServicesPage() {
  return (
    <StoryShell from={0.3} to={0.7} skyline="gurgaon" guide="Got an app idea? Start here 👇">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Mobile app development services",
            serviceType: "Mobile app development",
            url: `${siteConfig.url}/services`,
            provider: { "@id": PERSON_ID },
            areaServed: ["India", "United Kingdom", "United States", "Europe"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "App development services",
              itemListElement: servicePages.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.name, url: `${siteConfig.url}/services/${s.slug}` },
              })),
            },
          },
          breadcrumbLd([{ name: "Services", path: "/services" }]),
        ]}
      />
      <Container className="pt-10 sm:pt-14">
        <StoryCard>
          <Kicker n={1} label="Services" note="Android · Kotlin · Compose" color="#34A853" />
          <h1 className="mt-4 font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
            Mobile app development{" "}
            <span className="font-serif text-[1.1em] font-normal italic text-[#34A853]">services</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            I help companies and founders plan, build and improve mobile apps. Android has been my full-time craft since
            2015, with apps for field video, workplace learning and online shopping behind me.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex h-12 items-center rounded-full border-2 border-slate-900 bg-[#188038] px-6 text-sm font-bold text-white shadow-[4px_4px_0_#0f172a]">
              Tell me about your app →
            </Link>
            <Link href="/work" className="inline-flex h-12 items-center rounded-full border-2 border-slate-900 bg-white px-6 text-sm font-bold shadow-[4px_4px_0_#0f172a]">
              See apps I’ve built
            </Link>
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={["Android apps", "Kotlin", "Jetpack Compose", "Multiplatform", "Performance", "Play Store"]} />
      </div>

      <Container className="space-y-8 pb-8 pt-12">
        <div className="grid gap-6 md:grid-cols-2">
          {servicePages.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group block">
              <StoryCard className="h-full transition-transform group-hover:-translate-y-1">
                <p className="text-3xl" aria-hidden>{s.emoji}</p>
                <h2 className="mt-3 font-display text-2xl font-bold">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.intro}</p>
                <p className="mt-4 text-sm font-bold text-[#188038]">Read more →</p>
              </StoryCard>
            </Link>
          ))}
        </div>
        <ServiceFaq faqs={servicesHubFaqs} />
      </Container>
    </StoryShell>
  );
}
