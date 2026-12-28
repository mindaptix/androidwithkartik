import type { LogoKey } from "@/components/TechLogo";
import type { SceneName } from "@/components/journey/CityScene";

/**
 * Scroll-story content for the home page.
 *
 * Each chapter is one "hour" of the day: the sky behind the page moves from
 * dawn to night as you scroll from 2015 to today.
 *
 * Photos live in /public/journey. They are colour-graded to the theme with
 * scripts/grade-photos.py; the hero cutout was made with scripts/cutout.swift.
 *
 * `todo` notes are reminders for the author only — they are not shown on the site.
 */

export type Skyline =
  | "gurgaon"
  | "campus"
  | "towers"
  | "berlin"
  | "london"
  | "bengaluru"
  | "stage"
  | "university"
  | "chandigarh"
  | "jalandhar";

export type JourneyPhoto = {
  src: string;
  alt: string;
  /** Short handwritten-style caption under the polaroid. */
  caption?: string;
  /** Landscape photo → wider polaroid in the media strip. */
  landscape?: boolean;
  objectPosition?: string;
  /** Short muted clip (mp4) that loops in place of the photo; `src` is its poster frame. */
  video?: string;
};

export type AppInfo = {
  name: string;
  /** Publisher / company shown under the name. */
  maker?: string;
  /** App icon in /public/apps. Without it, a letter tile is shown. */
  icon?: string;
  initials?: string;
  color?: string;
  store?: { label: string; href: string };
  screenshots?: { src: string; alt: string; /** CSS aspect-ratio, default 9 / 19 */ aspect?: string }[];
};

export type ChapterSticker = { emoji?: string; logo?: LogoKey; label?: string };

export type ChapterDecor = {
  /** Huge outlined word drifting in the background. */
  ghost: string;
  stickers: ChapterSticker[];
  /** Conference badge on a lanyard (event chapters only). */
  badge?: {
    event: string;
    sub: string;
    role: "TEAM" | "SPEAKER" | "JUDGE" | "ATTENDEE";
    /** Header gradient colours. */
    from: string;
    to: string;
  };
};

export type JourneyChapter = {
  id: string;
  /** Shown on the floating clock, e.g. "06:00". */
  time: string;
  /** Short label next to the clock / card header. */
  when: string;
  place: string;
  kicker: string;
  /** Title is split so the accent part renders in italic serif colour. */
  title: { lead: string; accent: string };
  /** Country flag shown after the title. */
  flag?: "de" | "in" | "gb";
  body: string;
  tags: string[];
  skyline: Skyline;
  /** Detailed animated landmark scene to draw instead of the simple skyline. */
  scene?: SceneName;
  /** What the Android guide says while this chapter is on screen. */
  guide: string;
  /** Optional extra lines the guide rotates through while the chapter is on screen. */
  guideLines?: string[];
  /** Optional cinematic letterbox caption shown the first time the chapter is reached. */
  intro?: { route: string; title: string };
  /** Apps built in this chapter, shown as chips (and phone screenshots when available). */
  apps?: AppInfo[];
  /** Decoration for the empty half beside the card. */
  decor?: ChapterDecor;
  accent: "green" | "blue" | "red" | "yellow";
  photos?: JourneyPhoto[];
  link?: { label: string; href: string };
  /** Placeholder note shown on the card until real details are added. */
  todo?: string;
};

export const journeyHero = {
  role: "Android & mobile app developer",
  eyebrow: "Since 2015 · Gurgaon → London → Berlin → Bengaluru",
  lines: [
    { lead: "From one", accent: "APK." },
    { lead: "To the world’s", accent: "stages." },
  ],
  body: "I’m Kartik — a Senior Android Engineer and mobile app developer who started with a shopping app in 2015 and today speaks, judges and learns at Android and AI events across Europe and India. Scroll, and walk through the day with me.",
  guide: "Hi! I’m Droidy. I’ll walk you through Kartik’s journey. Keep scrolling ↓",
  cutout: {
    src: "/journey/kartik-cutout.png",
    alt: "Kartik Setia standing, wearing a patterned jacket and sunglasses",
  },
};

export const journeyMarquee = [
  "Kotlin",
  "Jetpack Compose",
  "CameraX",
  "Droidcon London",
  "Droidcon Berlin",
  "Droidcon Uganda",
  "GenAI Conclave",
  "InnoSprint 2.0",
  "PromptWars",
  "Droidcon India",
  "DevFest Chandigarh",
  "Coroutines",
  "Community",
];

export const journeyChapters: JourneyChapter[] = [
  {
    id: "first-build",
    apps: [
      {
        name: "StalkBuyLove",
        maker: "E-commerce · Android",
        initials: "SBL",
        color: "#e0707a",
        store: { label: "Aptoide", href: "https://stalkbuylove.in.aptoide.com/app" },
        screenshots: [
          { src: "/apps/stalkbuylove-home.jpg", alt: "StalkBuyLove app home screen with the Riverside banner and What’s New", aspect: "514 / 876" },
        ],
      },
    ],
    decor: { ghost: "2015", stickers: [{ logo: "android", label: "first APK" }, { emoji: "🐞", label: "first bug" }, { emoji: "💳" }, { emoji: "☕" }] },
    time: "06:00",
    when: "2015",
    place: "Gurgaon",
    kicker: "Hello, World",
    title: { lead: "The first", accent: "build." },
    body: "It started with an internship at Cwide Softech, then StalkBuyLove — an e-commerce app for Android 4.0+ with payments, product listings and checkout. My first real users, my first real crashes.",
    tags: ["Java", "Android 4.0+", "Payments", "E-commerce"],
    skyline: "gurgaon",
    guide: "6 AM, 2015. Every Android journey starts with a Hello World.",
    accent: "green",
    photos: [
      {
        src: "/apps/fashion-app-concept.jpg", landscape: true,
        alt: "Fashion shopping app UI concept with product, details and try-on screens, designed by Kartik",
        caption: "Fashion app concept · my design",
      },
    ],
    todo: "Add start month, your first feature at StalkBuyLove, and one memorable moment.",
  },
  {
    id: "humanlearning",
    apps: [
      {
        name: "Winsight",
        maker: "HumanLearning",
        icon: "/apps/winsight-icon.png",
        initials: "W",
        color: "#2f66c9",
        store: { label: "APKPure", href: "https://apkpure.com/winsight/com.humanlearning.winsight" },
        screenshots: [
          { src: "/apps/winsight-android-home.jpg", alt: "Winsight Android home with SmartVideoNotes, Curated Collections and the capture menu open", aspect: "1080 / 2340" },
          { src: "/apps/winsight-ios-capture.jpg", alt: "Winsight iOS home with the SmartVideoNote capture button", aspect: "1080 / 2340" },
        ],
      },
      {
        name: "Quotum",
        maker: "Personal project · Travel",
        icon: "/apps/quotum-icon.png",
        initials: "Q",
        color: "#f0567a",
        store: { label: "Website", href: "https://www.quotumapp.com" },
        screenshots: [
          {
            src: "/apps/quotum-search-trip.jpg",
            alt: "Quotum app Search Trip screen with shared rides to Halifax, Blackburn, St Helens and Stockport",
            aspect: "792 / 1696",
          },
        ],
      },
    ],
    decor: { ghost: "SCALE", stickers: [{ emoji: "📚", label: "Winsight" }, { emoji: "✈️", label: "Quotum" }, { emoji: "📶", label: "offline-first" }, { emoji: "🎓" }, { logo: "java", label: "Java" }] },
    time: "09:00",
    when: "2015 — 2020",
    place: "HumanLearning-UK · Gurugram",
    kicker: "Five years of shipping",
    title: { lead: "Learning to", accent: "scale." },
    body: "At HumanLearning-UK I built and maintained Winsight, a learning & development app used by client teams — authentication, content delivery, offline access and reporting. Along the way I built Quotum myself — a travel app that connects nearby travellers.",
    tags: ["Winsight", "Quotum", "Offline-first", "Kotlin / Java"],
    skyline: "london",
    scene: "london",
    guide: "Morning! Five years, two apps, one big lesson: offline matters.",
    accent: "blue",
    photos: [
      { src: "/journey/gdd-india-2017.jpg", alt: "Kartik at the GDD India sign at Google Developer Days in Bengaluru", caption: "GDD India · Bengaluru", landscape: true },
      { src: "/journey/google-associate-cert-2018.jpg", alt: "Google Associate Android Developer certificate for Kartik Setia, March 2018", caption: "Associate Android Developer · 2018", landscape: true },
      { src: "/journey/vyn-mug-desk-2018.jpg", alt: "SmartVideoNotes mug next to a laptop at the Vyn office in 2017", caption: "Vyn office · 2017" },
      { src: "/journey/london-desk-2018.jpg", alt: "Laptop with code and a bottle of orange juice at the London office", caption: "Coding in London · 2016" },
      { src: "/journey/london-phone-box-2018.jpg", alt: "Kartik next to a red telephone box in London at night", caption: "London · 2016" },
      { src: "/journey/london-eye-2018.jpg", alt: "Selfie by the Thames with the London Eye lit up in red", caption: "London Eye · 2016" },
    ],
    todo: "Add user numbers / clients for Winsight and a key win.",
  },
  {
    id: "droidcon-london",
    decor: { ghost: "LONDON", stickers: [{ emoji: "💂" }, { emoji: "🫖", label: "tea break" }, { emoji: "🚇", label: "mind the gap" }, { emoji: "☔" }] },
    time: "10:30",
    when: "Oct – Dec 2019",
    place: "London, UK",
    kicker: "Across the Channel",
    title: { lead: "Mind the", accent: "gap." },
    flag: "gb",
    body: "October 2019 took me to Droidcon London (24–25 Oct) — my first Droidcon, and the start of my years on the Droidcon organising team. A few weeks later, at our London office, I gave a talk on what’s coming next in Android and what we could bring into Vyn, and showed Quotum — a travel app I built myself to connect nearby travellers.",
    tags: ["Droidcon London 2019", "Droidcon team", "Speaker", "Quotum"],
    skyline: "london",
    guide: "Morning by the Thames. First Droidcon, first talk abroad! 🇬🇧",
    accent: "blue",
    photos: [
      { src: "/journey/droidcon-london-2019-badge.jpg", alt: "Kartik's Droidcon London 24–25 Oct 2019 badge", caption: "Droidcon London 2019" },
      { src: "/journey/droidcon-london-2019-crowd.jpg", alt: "Kartik sitting on the floor in front of a packed Droidcon London 2019 audience", caption: "Front row, on the floor 😄", landscape: true, objectPosition: "30% 65%" },
      { src: "/journey/london-tower-bridge-2019.jpg", alt: "Kartik by the Thames with Tower Bridge behind him", caption: "Tower Bridge" },
      { src: "/journey/london-office-talk.jpg", alt: "Kartik presenting at the London office in December 2019", caption: "Talk at the London office", landscape: true, objectPosition: "30% 50%" },
      { src: "/journey/london-office-audience.jpg", alt: "The team listening to the talk in the London office", caption: "Full room", landscape: true },
      { src: "/journey/london-office-team.jpg", alt: "Team photo at the London office in December 2019", caption: "The London team", landscape: true },
      { src: "/journey/london-christmas.jpg", alt: "Kartik next to a Christmas tree in London", caption: "Christmas in London" },
    ],
  },
  {
    id: "vyntelligence",
    apps: [
      {
        name: "Vyn SmartVideoNotes",
        maker: "HumanLearning Ltd. · Vyntelligence",
        icon: "/apps/vyn-smartvideonotes-icon.png",
        store: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.vyntelligence.vyn" },
        screenshots: [
          {
            src: "/apps/vyn-storyboards.jpg",
            alt: "Vyn SmartVideoNotes Storyboards screen with workflows like Fuse Upgrade, Streetworks and Asset Inspection",
            aspect: "674 / 1486",
          },
        ],
      },
    ],
    decor: { ghost: "VIDEO", stickers: [{ emoji: "🎥", label: "CameraX" }, { emoji: "⚡", label: "−50% load" }, { emoji: "🎞️" }, { logo: "kotlin", label: "Kotlin Flow" }] },
    time: "12:00",
    when: "2020 — Today",
    place: "Vyntelligence · Gurugram",
    kicker: "Video-first",
    title: { lead: "Lights, camera,", accent: "Kotlin." },
    body: "At Vyntelligence I build a video-first app for capturing and sharing mission-critical moments. CameraX recording and playback, a migration from RxJava to Flow, and app load times cut in half.",
    tags: ["CameraX", "ExoPlayer", "Kotlin Flow", "−50% load time"],
    skyline: "towers",
    guide: "High noon. This is where video, performance and Compose came together.",
    accent: "red",
    photos: [
      { src: "/journey/vyn-stand-2019.jpg", alt: "The Vyn SmartVideoNotes stand at an event in 2019, with a demo screen and banner", caption: "Vyn stand · 2019" },
    ],
    todo: "Add the biggest launch you led and any numbers you can share.",
  },
  {
    id: "droidcon-london-2024",
    decor: {
      ghost: "LONDON",
      stickers: [{ emoji: "🎃", label: "Halloween week" }, { emoji: "👻" }, { logo: "compose", label: "Compose" }, { emoji: "☕", label: "office hours" }],
      badge: { event: "droidcon", sub: "London · Oct 31 – Nov 1, 2024", role: "TEAM", from: "#34a853", to: "#0f766e" },
    },
    time: "13:30",
    when: "Oct 31 – Nov 1, 2024",
    place: "Droidcon London",
    kicker: "Halloween week",
    title: { lead: "Back in", accent: "London." },
    flag: "gb",
    body: "Droidcon London 2024, the Halloween-week edition, with the organising team. Two days under one huge glass roof: talks on the main stage, Google office hours, the droidcon Academy stand and an Android “Monster Mash” party to close it out.",
    tags: ["Droidcon London 2024", "Droidcon team", "Google office hours", "#dcldn24"],
    skyline: "london",
    scene: "london",
    guide: "Lunchtime in London. Droidcon week, with the team again! 🎃",
    accent: "green",
    intro: { route: "Gurugram → London", title: "Droidcon London · 2024" },
    photos: [
      { src: "/journey/video/london24-selfie.jpg", video: "/journey/video/london24-selfie.mp4", alt: "Kartik in a droidcon T-shirt and lanyard at the Droidcon London 2024 venue", caption: "Team tee on, day 1" },
      { src: "/journey/london24-team-selfie.jpg", alt: "Kartik taking a selfie with friends from the Droidcon team at Droidcon London 2024", caption: "Droidcon friends", landscape: true },
      { src: "/journey/london24-stage.jpg", alt: "The Droidcon London 2024 main stage with a giant wooden Android", caption: "The main stage", landscape: true },
      { src: "/journey/video/london24-venue.jpg", video: "/journey/video/london24-venue.mp4", alt: "Wide view of the Droidcon London 2024 hall under a glass roof", caption: "The hall from above", landscape: true },
      { src: "/journey/london24-ask-android.jpg", alt: "A full room watching the #AskAndroid panel at Droidcon London 2024", caption: "#AskAndroid panel", landscape: true },
      { src: "/journey/london24-google-office-hours.jpg", alt: "Google office hours lounge at Droidcon London 2024", caption: "Google office hours", landscape: true },
      { src: "/journey/video/london24-booths.jpg", video: "/journey/video/london24-booths.mp4", alt: "Walking past the sponsor booths at Droidcon London 2024", caption: "Booth crawl" },
      { src: "/journey/london24-party.jpg", alt: "“Party: Android Monster Mash!” sign at Droidcon London 2024", caption: "Monster Mash 🎃" },
      { src: "/journey/london24-academy.jpg", alt: "The droidcon Academy stand at Droidcon London 2024", caption: "droidcon Academy", landscape: true },
      { src: "/journey/video/london24-street.jpg", video: "/journey/video/london24-street.mp4", alt: "Kartik walking through the streets of London", caption: "London streets" },
    ],
  },
  {
    id: "droidcon-berlin",
    decor: {
      ghost: "BERLIN",
      stickers: [{ logo: "compose", label: "Compose deep dives" }, { emoji: "🌭", label: "currywurst" }, { emoji: "🚇", label: "U-Bahn" }, { emoji: "🐻" }, { emoji: "🎨", label: "East Side Gallery" }],
      badge: { event: "droidcon", sub: "Berlin · Oct 7–9, 2026", role: "TEAM", from: "#e0218a", to: "#6a3df0" },
    },
    time: "15:00",
    when: "Oct 7–9, 2026",
    place: "Droidcon Berlin · Messe Berlin",
    kicker: "One Android family",
    title: { lead: "Guten Tag,", accent: "Berlin." },
    flag: "de",
    body: "Back with the Droidcon organising team for 3 days and 20+ talks at Messe Berlin — smart glasses, on-device AI, Compose deep dives, ANRs at scale and a lot of coffee. In the gaps I walked Berlin, from the venue all the way to the East Side Gallery.",
    tags: ["Android XR", "On-device AI", "Compose", "ANRs at scale"],
    skyline: "berlin",
    guide: "Afternoon in Berlin. Danke for the coffee and the Compose deep dives!",
    accent: "yellow",
    photos: [
      { src: "/journey/berlin-stage-selfie.jpg", alt: "Kartik at the Droidcon Berlin 2026 main stage", caption: "Day 1, main stage" },
      { src: "/journey/berlin-mascot.jpg", alt: "Kartik next to the giant blue droidcon mascot", caption: "Made a new friend" },
      { src: "/journey/berlin-messe.jpg", alt: "Selfie outside Messe Berlin", caption: "Messe Berlin" },
      { src: "/journey/europe-autumn-walk.jpg", alt: "Kartik on an autumn walk in Germany", caption: "Autumn walks" },
    ],
  },
  {
    id: "lpu-speaker",
    decor: {
      ghost: "SPEAKER",
      stickers: [{ emoji: "🎤", label: "on the mic" }, { emoji: "🤖", label: "GenAI" }, { emoji: "🎓" }, { emoji: "🏆" }],
      badge: { event: "GenAI Conclave", sub: "LPU · Oct 22, 2026", role: "SPEAKER", from: "#ea4335", to: "#fbbc04" },
    },
    time: "18:30",
    when: "GenAI Conclave · Oct 22, 2026",
    place: "Lovely Professional University · Jalandhar",
    kicker: "On the mic",
    title: { lead: "Beyond", accent: "chatbots." },
    body: "Invited as a speaker at GenAI Conclave 2026 at LPU, with Google for Developers. My talk, “Beyond Chatbots: Building Intelligent Android Apps with Generative AI”, was for a packed hall of students and developers.",
    tags: ["Speaker", "Generative AI", "Android", "Google for Developers"],
    skyline: "jalandhar",
    guide: "Mic check! Kartik on stage at LPU, talking AI inside Android apps.",
    accent: "red",
    photos: [
      { src: "/journey/lpu-speaking.jpg", landscape: true, alt: "Kartik speaking at the podium at Lovely Professional University", caption: "Beyond Chatbots", objectPosition: "60% 30%" },
      { src: "/journey/lpu-memento.jpg", landscape: true, alt: "Kartik receiving a memento at GenAI Conclave", caption: "Thank you, LPU" },
      { src: "/journey/lpu-audience.jpg", landscape: true, alt: "Audience at the GenAI Conclave talk", caption: "A full house" },
    ],
  },
  {
    id: "cu-judge",
    decor: {
      ghost: "JURY",
      stickers: [{ emoji: "⚖️", label: "judging" }, { emoji: "💡", label: "ideas" }, { emoji: "🧑‍💻" }, { emoji: "🚀", label: "Antigravity" }],
      badge: { event: "InnoSprint 2.0", sub: "Chandigarh University · Oct 24", role: "JUDGE", from: "#4285f4", to: "#34a853" },
    },
    time: "19:30",
    when: "InnoSprint 2.0 · Oct 24, 2026",
    place: "Chandigarh University",
    kicker: "On the jury",
    title: { lead: "Judging the", accent: "builders." },
    body: "Invited as a judge for InnoSprint 2.0 — Build with Antigravity, a hackathon at Chandigarh University with GDG Chandigarh and Google for Developers. Reviewing student teams’ builds and picking the ideas that shipped real value.",
    tags: ["Judge", "Hackathon", "GDG Chandigarh", "Antigravity"],
    skyline: "chandigarh",
    guide: "Judge mode: on. Students built some wild things at Chandigarh University!",
    accent: "blue",
    photos: [
      { src: "/journey/cu-judge-recognition.jpg", landscape: true, alt: "Kartik receiving recognition on stage at InnoSprint 2.0", caption: "Recognised as judge" },
      { src: "/journey/cu-judges-panel.jpg", landscape: true, alt: "Kartik with the judges panel in the InnoSprint audience", caption: "Judges’ row" },
      { src: "/journey/cu-appreciation.jpg", alt: "Token of appreciation presented to Kartik Setia", caption: "Token of appreciation" },
    ],
  },
  {
    id: "droidcon-india",
    decor: {
      ghost: "BENGALURU",
      stickers: [{ emoji: "☕", label: "filter coffee" }, { emoji: "🥞", label: "masala dosa" }, { emoji: "🛺", label: "auto" }, { logo: "android", label: "Android 17" }, { emoji: "💜", label: "Namma Metro" }],
      badge: { event: "droidcon", sub: "Bengaluru · Nov 20, 2026", role: "TEAM", from: "#1a73e8", to: "#34d399" },
    },
    time: "21:00",
    when: "Nov 20, 2026",
    place: "Droidcon India · Bengaluru",
    kicker: "Back home",
    title: { lead: "Namaskara,", accent: "Bengaluru." },
    body: "On the organising team again at Droidcon India, and I still came back with a full notebook — Android 17, AI-powered UI testing, MCP on Android and agents debugging production. And between the talks, real conversations with the Googlers who build the tools we use every day.",
    tags: ["Droidcon team", "Android 17", "AI testing", "MCP"],
    skyline: "bengaluru",
    guide: "Night lights in Namma Bengaluru. Droidcon came home!",
    guideLines: [
      "Namaskara! Welcome to Namma Bengaluru 🌿",
      "Auto anna wants “meter plus extra”. Classic.",
      "Stuck at Silk Board? Perfect time to refactor some Kotlin.",
      "Filter coffee first, Droidcon second ☕",
      "Namma Metro: the real MVP of this city 💜",
    ],
    intro: { route: "Gurugram → Bengaluru", title: "Droidcon India · Nov 20, 2026" },
    accent: "green",
    photos: [
      { src: "/journey/india-welcome-selfie.jpg", alt: "Selfie with a Googler in front of the Droidcon India welcome stage", caption: "Welcome to Droidcon", objectPosition: "50% 35%" },
      { src: "/journey/india-office-hours.jpg", alt: "Selfie with a Googler by the Office Hours with Google board", caption: "Office hours", objectPosition: "50% 35%" },
      { src: "/journey/india-group.jpg", alt: "Group photo at the Droidcon India backdrop", caption: "Till next time" },
    ],
    todo: "Add the Googlers’ names for captions if you want them shown.",
  },
  {
    id: "devfest-chandigarh",
    decor: {
      ghost: "DEVFEST",
      stickers: [{ emoji: "🎤", label: "speaker" }, { emoji: "🕶️", label: "Meta glasses" }, { logo: "android", label: "Android" }, { emoji: "🎙️", label: "voice" }],
      badge: { event: "DevFest", sub: "Chandigarh · Dec 19, 2026", role: "SPEAKER", from: "#34a853", to: "#4285f4" },
    },
    time: "22:00",
    when: "DevFest Chandigarh · Dec 19, 2026",
    place: "SVIET, Chandigarh",
    kicker: "On stage",
    title: { lead: "Taps, voice &", accent: "first-person video." },
    body: "Speaker at DevFest Chandigarh 2026 with GDG Chandigarh, GDG On Campus SVIET and The Uniques. A live look at building an Android app that works with Meta smart glasses — taps, voice commands and first-person video, straight into a real app.",
    tags: ["Speaker", "DevFest", "GDG Chandigarh", "Meta glasses"],
    skyline: "chandigarh",
    guide: "Back in Chandigarh, this time on the DevFest stage!",
    accent: "red",
    photos: [
      { src: "/journey/gdg-chandigarh-2026-stage.jpg", alt: "Kartik Setia on stage beside the giant Google G at DevFest Chandigarh 2026", caption: "DevFest stage", objectPosition: "35% 35%" },
      { src: "/journey/devfest-chd-felicitation.jpg", landscape: true, alt: "Speakers felicitated on stage at DevFest Chandigarh 2026", caption: "Felicitation" },
      { src: "/journey/devfest-chd-certificate.jpg", landscape: true, alt: "DevFest Chandigarh 2026 certificate of appreciation, speaker badge and gifts", caption: "Certificate of appreciation" },
    ],
    link: { label: "Read: Meta glasses + Android", href: "/blog/integrating-meta-smart-glasses-with-android" },
  },
  {
    id: "community",
    decor: { ghost: "COMMUNITY", stickers: [{ emoji: "🤝" }, { emoji: "💬", label: "Stack Overflow" }, { emoji: "⭐", label: "PromptWars Top 10" }, { logo: "android", label: "Google AAD" }] },
    time: "23:00",
    when: "Always on",
    place: "The Android community",
    kicker: "Giving back",
    title: { lead: "Paying it", accent: "forward." },
    body: "On the Droidcon organising team since 2019, speaker at GenAI Conclave (LPU) and at our London office, judge at InnoSprint 2.0 (Chandigarh University), Top 10 at Google for Developers’ PromptWars, and a Google-certified Associate Android Developer since 2018 — plus answers on Stack Overflow.",
    tags: ["Droidcon team", "Speaker", "Hackathon judge", "PromptWars Top 10"],
    skyline: "gurgaon",
    guide: "Almost midnight. The best part of Android is the people.",
    accent: "yellow",
    link: { label: "Stack Overflow profile", href: "https://stackoverflow.com/users/4613372/kartik-setia" },
    todo: "Add blogs, open source, mentoring or your “Android With Kartik” series links.",
  },
];
