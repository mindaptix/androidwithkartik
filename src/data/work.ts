/** "My Work" page content: apps, open source and articles. */

export type WorkApp = {
  name: string;
  by: string;
  years: string;
  icon?: string;
  initials?: string;
  color: string;
  text: string;
  tags: string[];
  shots: { src: string; alt: string; aspect: string }[];
  link?: { label: string; href: string };
  kind?: "app" | "design";
  /** Drawn as a little agent chain when there are no screenshots. */
  flow?: string[];
  /** Desktop screenshot + overlapping phone screenshot (wide card). */
  showcase?: { desktop: { src: string; alt: string; aspect: string }; phone: { src: string; alt: string; aspect: string } };
};

export const workApps: WorkApp[] = [
  {
    name: "Vyn SmartVideoNotes",
    by: "Vyntelligence",
    years: "2020 – Present",
    icon: "/apps/vyn-smartvideonotes-icon.png",
    color: "#8dc63f",
    text: "Video-first app for capturing and sharing mission-critical moments with guided “point & shoot” storyboards — CameraX capture, Kotlin Flow and app load times cut in half.",
    tags: ["Kotlin", "CameraX", "ExoPlayer", "Kotlin Flow"],
    shots: [{ src: "/apps/vyn-storyboards.jpg", alt: "Vyn SmartVideoNotes storyboards screen", aspect: "674 / 1486" }],
    link: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.vyntelligence.vyn" },
  },
  {
    name: "Winsight",
    by: "HumanLearning",
    years: "2015 – 2020",
    icon: "/apps/winsight-icon.png",
    color: "#2f66c9",
    text: "Learning & development app for client teams — SmartVideoNotes, curated collections, authentication, offline access and reporting.",
    tags: ["Android", "Java / Kotlin", "Offline-first", "Video"],
    shots: [
      { src: "/apps/winsight-android-home.jpg", alt: "Winsight Android home screen", aspect: "1080 / 2340" },
      { src: "/apps/winsight-ios-capture.jpg", alt: "Winsight capture screen", aspect: "1080 / 2340" },
    ],
    link: { label: "APKPure", href: "https://apkpure.com/winsight/com.humanlearning.winsight" },
  },
  {
    name: "Kryvo",
    by: "Personal product",
    years: "2026",
    icon: "/apps/kryvo-icon.png",
    color: "#5b7ee5",
    text: "A full AI team on one server I own — $0 cloud AI bill. One goal goes to a CEO agent, a Manager splits it into tasks, specialist agents (Next.js, iOS, SEO, research) do the work, and nothing touches the code until I approve it. Runs only open models, on desktop, web, iOS and Android.",
    tags: ["Multi-agent", "Open models", "Self-hosted", "iOS + Android"],
    shots: [],
    flow: ["🎯 Goal", "👔 CEO agent", "🗂️ Manager", "🧑‍💻 Specialists", "✅ My approval"],
    showcase: {
      desktop: { src: "/apps/kryvo-desktop-agents.jpg", alt: "Kryvo desktop — the agent office with CEO, Manager and specialist agents at their desks", aspect: "1176 / 940" },
      phone: { src: "/apps/kryvo-phone-task.png", alt: "Kryvo on iPhone — a task waiting for edit approval with the agents’ activity log", aspect: "480 / 1038" },
    },
  },
  {
    name: "Quotum",
    by: "Personal project",
    years: "Side project",
    icon: "/apps/quotum-icon.png",
    color: "#f0567a",
    text: "A travel app I built myself to connect nearby travellers — find people heading the same way and share the trip.",
    tags: ["Android", "Java", "Travel", "Ride sharing"],
    shots: [{ src: "/apps/quotum-search-trip.jpg", alt: "Quotum search trip screen", aspect: "792 / 1696" }],
    link: { label: "Website", href: "https://www.quotumapp.com" },
  },
  {
    name: "StalkBuyLove",
    by: "StalkBuyLove",
    years: "2015",
    initials: "SBL",
    color: "#e0707a",
    text: "Android shopping app for India’s online fashion store — payments, product listings and checkout for Android 4.0+.",
    tags: ["Android 4.0+", "Java", "Payments", "E-commerce"],
    shots: [{ src: "/apps/stalkbuylove-home.jpg", alt: "StalkBuyLove app home screen", aspect: "514 / 876" }],
    link: { label: "Aptoide", href: "https://stalkbuylove.in.aptoide.com/app" },
  },
  {
    name: "Fashion app concept",
    by: "My design",
    years: "UI concept",
    initials: "UI",
    color: "#9b5cf6",
    text: "A fashion shopping app concept I designed — product discovery, details and a try-on view.",
    tags: ["UI design", "Concept"],
    shots: [{ src: "/apps/fashion-app-concept.jpg", alt: "Fashion shopping app UI concept", aspect: "1032 / 774" }],
    kind: "design",
  },
];

export const openSource = [
  {
    name: "GitHub",
    handle: "@kartiksetia",
    text: "Code, experiments and samples.",
    href: "https://github.com/kartiksetia",
    icon: "/logos/social/github-dark.svg",
    color: "#0f172a",
  },
  {
    name: "Stack Overflow",
    handle: "Kartik Setia",
    text: "Answers to Android, Kotlin and Java questions.",
    href: "https://stackoverflow.com/users/4613372/kartik-setia",
    icon: "/logos/social/stackoverflow.svg",
    color: "#F48024",
  },
];

/** Long-form notes Kartik writes on LinkedIn. */
export const linkedinNotes = [
  {
    title: "From Pixels to Spatial Intelligence — notes from next.app devCon Berlin",
    text: "Android XR, Jetpack XR SDK, ARCore anchors and offline AI that answers from manuals — and what it could mean for field engineers at Vyntelligence.",
    tag: "Android XR",
  },
  {
    title: "On-device or cloud? Knowing when to use each",
    text: "The best AI architecture isn’t one or the other — a field guide to splitting work between the phone and the server.",
    tag: "On-device AI",
  },
  {
    title: "Thank you, Droidcon India",
    text: "CameraX & Media3, Compose and the Googlers who keep the community moving — and a ticket sponsored by two generous people from the community.",
    tag: "Community",
  },
];

export const series = {
  title: "AndroidWithKartik — December series",
  text: "Droidcon lessons, Material 3 migration, a coroutines cheat-sheet, StateFlow vs SharedFlow, adaptive layouts, R8 rules and a 2026 recap.",
  href: "https://www.instagram.com/androidwithkartik/",
};
