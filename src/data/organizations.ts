/** Current and past organisations for the Organization page. */

export type Org = {
  name: string;
  role: string;
  place: string;
  start: string;
  end: string;
  /** Logo/icon in /public, or a letter tile. */
  icon?: string;
  initials?: string;
  color: string;
  summary: string;
  highlights: string[];
  apps?: { name: string; icon?: string; href?: string }[];
  /** Skill tags LinkedIn lists for the role. */
  tags?: string[];
};

export type RoleStep = { title: string; from: string; to: string; now?: boolean };

export const currentOrg: Org & {
  product: { name: string; logo: string; screenshot: string; href: string };
  roles: RoleStep[];
} = {
  name: "Vyntelligence",
  role: "Senior Software Engineer · Android",
  place: "Gurugram, India · Remote",
  start: "Aug 2020",
  end: "Present",
  icon: "/apps/vyn-smartvideonotes-icon.png",
  color: "#8dc63f",
  summary:
    "Building Vyn SmartVideoNotes — a video-first Android app that helps field teams capture, organise and share mission-critical moments through guided “point & shoot” storyboards.",
  highlights: [
    "Built video recording and playback on CameraX for guided, step-by-step capture.",
    "Cut app load times in half, lifting user satisfaction by around 20%.",
    "Migrated the networking and data layer from RxJava2 to LiveData and Kotlin Flow.",
    "Seamless video sharing for teams in the field and back at the office.",
  ],
  roles: [
    { title: "Software Product Engineer", from: "Aug 2020", to: "Apr 2026" },
    { title: "Senior Software Engineer", from: "Apr 2026", to: "Present", now: true },
  ],
  product: {
    name: "Vyn SmartVideoNotes",
    logo: "/apps/vyn-smartvideonotes-logo.png",
    screenshot: "/apps/vyn-storyboards.jpg",
    href: "https://play.google.com/store/apps/details?id=com.vyntelligence.vyn",
  },
};

export const pastOrgs: Org[] = [
  {
    name: "humanLearning Ltd",
    role: "Software Engineer",
    place: "London Area, UK",
    start: "Dec 2015",
    end: "Aug 2020",
    icon: "/apps/winsight-icon.png",
    color: "#2f66c9",
    summary: "Four years and nine months building learning & development products for client teams, with a London-based team.",
    highlights: [
      "Built and maintained Winsight — authentication, content delivery, offline access and reporting.",
      "Worked across Android and Microsoft Dynamics integrations.",
      "Gave a talk at the London office (Dec 2019) on what’s next in Android.",
    ],
    tags: ["Android", "Microsoft Dynamics", "Offline-first"],
    apps: [
      { name: "Winsight", icon: "/apps/winsight-icon.png", href: "https://apkpure.com/winsight/com.humanlearning.winsight" },
    ],
  },
  {
    name: "AppWebStudios",
    role: "Android Developer · Full-time",
    place: "Gurugram, Haryana",
    start: "Jun 2015",
    end: "Dec 2015",
    initials: "AWS",
    color: "#0ea5e9",
    summary: "First full-time Android role, straight out of college.",
    highlights: ["Built Android apps on-site with the mobile team."],
    tags: ["Android SDK", "Mobile Technology"],
  },
  {
    name: "StalkBuyLove",
    role: "Android Developer",
    place: "Gurugram, India",
    start: "2015",
    end: "2015",
    initials: "SBL",
    color: "#e0707a",
    summary: "India’s online fashion store — the first production shopping app on the journey.",
    highlights: ["Built the Android shopping app for Android 4.0+.", "Payments, product listings and checkout flows."],
    apps: [{ name: "StalkBuyLove", href: "https://stalkbuylove.in.aptoide.com/app" }],
  },
  {
    name: "Cwide Softech",
    role: "Android Developer Intern",
    place: "Gurgaon",
    start: "Jan 2015",
    end: "Jun 2015",
    initials: "CS",
    color: "#64748b",
    summary: "Where Android started — during the final semester of B.Tech.",
    highlights: ["Worked on True Wanderers, a travel project (Mar 2015 – Jan 2016) built with a teammate."],
  },
];

/** Training and internships before Android. */
export const earlyDays = [
  { name: "UV Softs Technology", what: "Web Development Internship", when: "Jun – Aug 2014", where: "Delhi NCR", tag: "Spring Framework", emoji: "🌱" },
  { name: "CMC Ltd", what: "SQL Training", when: "May – Jul 2013", where: "Gurugram", tag: "SQL", emoji: "🗄️" },
];

/** Side project shown alongside the organisations. */
export const sideProject = {
  name: "Quotum",
  icon: "/apps/quotum-icon.png",
  text: "A travel app I built myself to connect nearby travellers.",
  href: "https://www.quotumapp.com",
};
