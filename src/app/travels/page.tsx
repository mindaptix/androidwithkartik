import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Container } from "@/components/Container";
import { StoryShell } from "@/components/journey/StoryShell";
import { Kicker, StoryCard, WordStrip } from "@/components/journey/StoryUI";
import { COUNTRIES, FlagCoin, type Code } from "@/components/TravelFlags";
import { TravelStories, WhereAmIQuiz } from "@/components/TravelStories";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/travels",
  title: "Travels: 10 Countries and Counting",
  description:
    "Kartik Setia’s travels: 10 countries across Europe and Asia, postcards from the road and travel vlogs on YouTube (@iamkartiksetia).",
});

const REGION: Record<Code, string> = {
  in: "Home",
  gb: "Europe",
  sco: "Europe",
  de: "Europe",
  ch: "Europe",
  it: "Europe",
  pl: "Europe",
  sg: "Asia",
  th: "Asia",
  my: "Asia",
};

const postcards = [
  { src: "/journey/travel-chitkul.jpg", alt: "Kartik at the Chitkul village sign in the Himalayas", caption: "Chitkul, Himachal", code: "in" as Code, wide: true },
  { src: "/journey/travel-garmisch.jpg", alt: "Alpine meadow and mountains in Garmisch", caption: "Garmisch, Bavaria", code: "de" as Code, wide: true },
  { src: "/journey/london-christmas.jpg", alt: "Kartik next to a Christmas tree in London", caption: "Christmas in London", code: "gb" as Code },
  { src: "/journey/europe-autumn-walk.jpg", alt: "Kartik on an autumn walk in Germany", caption: "Autumn walks", code: "de" as Code },
  { src: "/journey/travel-old-town.jpg", alt: "Kartik in a European old town square", caption: "Old-town squares", code: "pl" as Code },
];

const TILT = [-2.5, 1.8, -1.2, 2.2, -1.8];

export default function TravelsPage() {
  return (
    <StoryShell from={0.18} to={0.72} skyline="berlin" guide="Passport ready? 10 stamps and counting ✈️">
      <Container className="pt-10 sm:pt-14">
        <StoryCard>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <Kicker n={1} label="Travels" note="Europe · Asia · India" color="#EA4335" />
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl">
                Travels: 10 countries &amp; <span className="font-serif text-[1.1em] font-normal italic text-[#EA4335]">counting</span>.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                Droidcons took me abroad; curiosity kept me on the road. Alps, old towns and Himalayan villages — with
                the camera rolling.
              </p>
              <div className="flex gap-3">
                {[
                  { v: "10", l: "countries", c: "#EA4335" },
                  { v: "2", l: "continents", c: "#F9AB00" },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl border-2 border-slate-900 bg-white px-4 py-3 shadow-[3px_3px_0_#0f172a]">
                    <p className="font-display text-3xl font-bold" style={{ color: s.c }}>
                      {s.v}
                    </p>
                    <p className="text-xs font-semibold text-slate-500">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* passport stamps */}
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {COUNTRIES.map((c, i) => (
                <li
                  key={c.code}
                  className="activity-in flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 p-3 text-center transition-transform hover:-translate-y-1 hover:border-slate-900"
                  style={{ rotate: `${[-3, 2, -1, 3, -2][i % 5]}deg`, animationDelay: `${i * 60}ms` }}
                >
                  <FlagCoin code={c.code} size={48} className="ring-2 ring-slate-900" />
                  <span className="text-xs font-bold leading-tight text-slate-800">{c.name}</span>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-400">{REGION[c.code]}</span>
                </li>
              ))}
            </ul>
          </div>
        </StoryCard>
      </Container>

      <Container className="pt-8">
        <StoryCard>
          <Kicker n={2} label="Stories" note="From @iamkartiksetia" color="#E4405F" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            Tap to <span className="font-serif text-[1.1em] font-normal italic text-[#E4405F]">travel</span> along
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            Berlin trams, Bavarian Alps, Himalayan villages and a long-tail boat in Thailand — one story at a time, with
            a little “did you know?” on every stop.
          </p>
          <div className="mt-6">
            <TravelStories />
          </div>
        </StoryCard>
      </Container>

      <div className="mt-12">
        <WordStrip words={COUNTRIES.map((c) => c.name)} />
      </div>

      <Container className="space-y-8 pb-8 pt-12">
        {/* Quiz */}
        <StoryCard>
          <Kicker n={3} label="Where am I?" note="A 5-photo quiz" color="#F9AB00" />
          <h2 className="mb-6 mt-4 font-display text-4xl font-bold tracking-tight">
            Guess the <span className="font-serif text-[1.1em] font-normal italic text-[#F9AB00]">place</span>
          </h2>
          <WhereAmIQuiz />
        </StoryCard>

        {/* Postcards */}
        <StoryCard>
          <Kicker n={4} label="Postcards" note="From the road" color="#F9AB00" />
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            Wish you were <span className="font-serif text-[1.1em] font-normal italic text-[#F9AB00]">here</span>
          </h2>
          <div className="media-strip -mx-2 mt-6 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-3 pb-5 pt-5">
            {postcards.map((p, i) => (
              <figure
                key={p.src}
                className="polaroid relative shrink-0 snap-start bg-white p-2 pb-1 shadow-[0_12px_30px_rgba(15,20,50,0.18)] ring-1 ring-slate-900/5"
                style={{ ["--tilt" as string]: `${TILT[i % TILT.length]}deg`, width: p.wide ? 380 : 220 }}
              >
                <div className="relative overflow-hidden bg-slate-200" style={{ height: 256 }}>
                  <Image src={p.src} alt={p.alt} fill quality={90} sizes={p.wide ? "380px" : "220px"} className="object-cover" />
                  <span className="absolute right-2 top-2">
                    <FlagCoin code={p.code} size={28} className="ring-2 ring-white" />
                  </span>
                </div>
                <figcaption className="px-1 pb-1 pt-1.5 font-serif text-[15px] italic text-slate-700">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </StoryCard>

        {/* Vlogs */}
        <StoryCard>
          <Kicker n={5} label="Watch the journeys" note="YouTube · Instagram" color="#FF0000" />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <a
              href="https://www.youtube.com/watch?v=fwBfxSyJjoM"
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-3xl border-2 border-slate-900 bg-black shadow-[5px_5px_0_#0f172a]"
            >
              <div className="relative aspect-video">
                <Image src="/journey/vlog-garmisch-thumb.jpg" alt="Garmisch travel vlog thumbnail — Munich se sirf 90 min door hai ye Alps" fill sizes="(max-width: 1024px) 90vw, 680px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="inline-flex h-16 w-24 items-center justify-center rounded-2xl bg-[#FF0000] shadow-lg transition-transform group-hover:scale-110">
                    <span className="ml-1 h-0 w-0 border-y-[12px] border-l-[20px] border-y-transparent border-l-white" />
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between bg-white px-5 py-3">
                <span className="text-sm font-bold text-slate-900">Munich se Germany Alps tak! 🚆 Garmisch-Partenkirchen vlog</span>
                <span className="shrink-0 text-sm font-bold text-[#FF0000]">Watch ↗</span>
              </div>
            </a>

            <div className="flex flex-col gap-4">
              {[
                { t: "@iamkartiksetia", s: "Travel vlogs on YouTube", href: siteConfig.links.youtube, icon: "youtube", c: "#FF0000" },
                { t: "@iamkartiksetia", s: "Personal Instagram · 600+ posts", href: siteConfig.links.instagram, icon: "instagram", c: "#E4405F" },
              ].map((x) => (
                <a
                  key={x.s}
                  href={x.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative flex items-center gap-4 overflow-hidden rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-1"
                >
                  <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: x.c }} />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                    <Image src={`/logos/social/${x.icon}.svg`} alt="" width={26} height={26} unoptimized />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-slate-900">{x.t}</span>
                    <span className="block text-xs font-semibold text-slate-500">{x.s}</span>
                  </span>
                  <span className="ml-auto font-bold" style={{ color: x.c }}>
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </StoryCard>
      </Container>
    </StoryShell>
  );
}
