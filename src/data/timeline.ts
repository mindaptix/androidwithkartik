export type TimelineEntry = {
  year: string;
  title: string;
  org?: string;
  location?: string;
  summary: string;
  tags?: string[];
};

export const timeline: TimelineEntry[] = [
  {
    year: "2024–Now",
    title: "Senior Android Engineer",
    org: "Company Name",
    location: "India / Remote",
    summary:
      "Leading Android architecture, performance profiling, and a Compose-first UI modernization on a large-scale app.",
    tags: ["Kotlin", "Compose", "Baselines", "ANRs"],
  },
  {
    year: "2020–2024",
    title: "Android Engineer",
    org: "Company Name",
    location: "Bengaluru, India",
    summary:
      "Built features end-to-end, improved stability, and mentored teammates on testing + calmer release hygiene.",
    tags: ["Modularization", "Testing", "Play Console", "CI/CD"],
  },
  {
    year: "2015–2020",
    title: "Android Developer",
    org: "Company Name",
    location: "India",
    summary:
      "Shipped multiple app iterations, migrated legacy Java → Kotlin, and optimized startup/scrolling for better UX.",
    tags: ["Java → Kotlin", "Refactors", "Startup", "UX"],
  },
  {
    year: "2012–2015",
    title: "Android tinkering phase",
    org: "Side projects",
    location: "India",
    summary:
      "Built small apps, learned the platform, and fell in love with shipping products end-to-end.",
    tags: ["Android", "Learning", "Side projects"],
  },
];

