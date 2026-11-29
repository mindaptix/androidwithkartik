import { JourneyStory } from "@/components/journey/JourneyStory";
import { journeyChapters, journeyHero, journeyMarquee } from "@/data/journey";
import { profile } from "@/data/profile";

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
