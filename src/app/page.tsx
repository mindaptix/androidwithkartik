import { JourneyStory } from "@/components/journey/JourneyStory";
import { journeyChapters, journeyHero, journeyMarquee } from "@/data/journey";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { profile } from "@/data/profile";

export const metadata = pageMetadata({
  path: "/",
  title: siteConfig.title,
  absoluteTitle: true,
  description: siteConfig.description,
});

export default function Home() {
  return (
    <JourneyStory
      hero={journeyHero}
      marquee={journeyMarquee}
      chapters={journeyChapters}
      email={profile.email}
    />
  );
}
