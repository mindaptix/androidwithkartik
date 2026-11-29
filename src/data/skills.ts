/**
 * Skills page content. Logos live in /public/logos (and /public/logos/skills);
 * soft skills use an emoji instead.
 */

export type Skill = {
  name: string;
  logo?: string;
  emoji?: string;
  /** Small tag shown on the chip, e.g. "KMP". */
  badge?: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  accent: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    blurb: "What I write every day — from Android to the web and iOS.",
    accent: "#3ddc84",
    skills: [
      { name: "Java", logo: "/logos/java.svg" },
      { name: "Kotlin Multiplatform", logo: "/logos/kotlin.svg", badge: "KMP" },
      { name: "Python", logo: "/logos/skills/python.svg" },
      { name: "Next.js", logo: "/logos/skills/nextjs.svg" },
      { name: "React", logo: "/logos/skills/react.svg" },
      { name: "Swift", logo: "/logos/skills/swift.svg", badge: "iOS" },
      { name: "Compose", logo: "/logos/compose.svg" },
    ],
  },
  {
    id: "frameworks",
    title: "Technologies & Frameworks",
    blurb: "Platforms I ship products on.",
    accent: "#6aa8ff",
    skills: [
      { name: "Android", logo: "/logos/android.svg" },
      { name: "Next.js", logo: "/logos/skills/nextjs.svg" },
      { name: "iOS", logo: "/logos/skills/ios.svg" },
      { name: "Swift", logo: "/logos/skills/swift.svg" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Local-first data and the queries behind it.",
    accent: "#ffc857",
    skills: [
      { name: "SQLite", logo: "/logos/skills/sqlite.svg" },
      { name: "SQL", logo: "/logos/skills/sql.svg" },
      { name: "Room", logo: "/logos/skills/room.svg" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    blurb: "Version control and team workflows.",
    accent: "#ff7a59",
    skills: [
      { name: "Git", logo: "/logos/skills/git.svg" },
      { name: "GitLab", logo: "/logos/skills/gitlab.svg" },
    ],
  },
  {
    id: "others",
    title: "Others",
    blurb: "The human side of shipping software.",
    accent: "#b08cff",
    skills: [
      { name: "Technical Writing", emoji: "✍️" },
      { name: "Public Speaking", emoji: "🎤" },
      { name: "Mentor", emoji: "🧑‍🏫" },
      { name: "Team Management", emoji: "👥" },
      { name: "Team Leadership", emoji: "🧭" },
      { name: "Product Development", emoji: "🛠️" },
      { name: "Product Management", emoji: "📈" },
    ],
  },
];

/** Logos that orbit the photo in the page header. */
export const orbitLogos = {
  inner: ["/logos/kotlin.svg", "/logos/compose.svg", "/logos/android.svg", "/logos/java.svg", "/logos/skills/swift.svg"],
  outer: [
    "/logos/skills/react.svg",
    "/logos/skills/python.svg",
    "/logos/skills/nextjs.svg",
    "/logos/skills/git.svg",
    "/logos/skills/gitlab.svg",
    "/logos/skills/sqlite.svg",
    "/logos/skills/ios.svg",
    "/logos/skills/room.svg",
  ],
};
