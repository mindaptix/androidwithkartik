/** Services pages: /services and /services/<slug>. */

export type ServicePage = {
  slug: string;
  /** Card title and breadcrumb. */
  name: string;
  /** <title> and meta description. */
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  accent: string;
  intro: string;
  color: string;
  emoji: string;
  sections: { heading: string; text?: string; points?: string[] }[];
  faqs: { q: string; a: string }[];
  reading: { label: string; href: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: "android-app-development",
    name: "Android app development",
    title: "Android App Development Services in Kotlin",
    description:
      "Native Android app development services by a senior engineer with 10+ years of experience. Kotlin, Jetpack Compose, offline-first data and Play Store release.",
    keywords: ["Android app development services", "Android app development", "custom Android app development", "Kotlin app development"],
    h1: "Android app development",
    accent: "services",
    intro:
      "Native Android apps built in Kotlin, from the first technical plan to the Play Store release. You work directly with the engineer who writes the code.",
    color: "#34A853",
    emoji: "🤖",
    sections: [
      {
        heading: "What I can build",
        text: "My background is in production apps for field teams, learning and shopping. These are the kinds of work I know well:",
        points: [
          "Camera and video apps using CameraX and Media3/ExoPlayer",
          "Offline-first business apps that sync when the network returns",
          "E-commerce apps with product listings, checkout and payments",
          "Android clients for an API or web product you already run",
        ],
      },
      {
        heading: "How a project runs",
        points: [
          "Scope: we agree the users, the must-have screens and what version one leaves out.",
          "Plan: you get an architecture outline, a list of risks and an estimate for each feature.",
          "Build: you install a working build regularly, so feedback comes early.",
          "Release: signing, store listing, data safety form, staged rollout and crash monitoring.",
        ],
      },
      {
        heading: "The technology",
        text: "Kotlin, coroutines and Flow, Jetpack Compose with Material 3, Room, WorkManager and Hilt. You own the source code, the signing setup and the Play Console account.",
      },
    ],
    faqs: [
      { q: "How much does Android app development cost?", a: "It depends on the number of screens, the backend, offline behaviour and integrations. Send me the feature list and I will reply with questions and an estimate broken down by feature." },
      { q: "Can you take over an existing Android app?", a: "Yes. I start with a short code review covering build health, crashes, architecture and Play policy, then we agree what to fix first." },
      { q: "Do you build the backend too?", a: "My focus is the app. I can work with your backend team, or help you choose a hosted backend if you do not have one." },
    ],
    reading: { label: "What drives the cost of an Android app", href: "/blog/android-app-development-cost" },
  },
  {
    slug: "jetpack-compose-development",
    name: "Jetpack Compose development & migration",
    title: "Jetpack Compose Development & XML Migration",
    description:
      "Jetpack Compose developer for new screens, design systems and gradual XML to Compose migration, with stable state, smooth scrolling and accessible UI.",
    keywords: ["Jetpack Compose developer", "Jetpack Compose development services", "XML to Compose migration", "Material 3 Android"],
    h1: "Jetpack Compose",
    accent: "development",
    intro:
      "New Compose screens, a Material 3 design system, or a steady move away from XML layouts while your team keeps shipping.",
    color: "#4285F4",
    emoji: "🧩",
    sections: [
      {
        heading: "What is included",
        points: [
          "Compose screens with clear state handling and previews",
          "A shared theme and component library based on Material 3",
          "Layouts that adapt to tablets, foldables and desktop windows",
          "Recomposition and scrolling checks on a release build",
        ],
      },
      {
        heading: "Migrating without a rewrite",
        text: "Compose and Views can live in the same app. I normally begin with the theme, move small reusable components next, and then convert whole screens as they come up for changes. Each step can be released on its own.",
      },
    ],
    faqs: [
      { q: "Do we have to migrate the whole app to Compose?", a: "No. ComposeView and AndroidView let both toolkits work together, so you can stop at any point and still have a working app." },
      { q: "Is Compose slower than XML views?", a: "A well-built Compose screen in a release build is smooth. Most slow screens I would look for come down to unstable state, heavy work during composition or missing list keys." },
    ],
    reading: { label: "MVVM architecture with Jetpack Compose", href: "/blog/mvvm-architecture-with-jetpack-compose" },
  },
  {
    slug: "android-app-performance-optimization",
    name: "App performance optimization",
    title: "Android App Performance Optimization Services",
    description:
      "Fix slow startup, jank, ANRs and memory problems in your Android app. Measured before and after with Macrobenchmark, Perfetto and Play Console vitals.",
    keywords: ["Android app performance optimization", "improve Android app startup time", "fix ANR Android", "Android performance consultant"],
    h1: "Android app performance",
    accent: "optimization",
    intro:
      "Slow apps lose users. I measure what is slow, fix the biggest causes first and show you the numbers before and after. At Vyntelligence I helped cut app load times in half.",
    color: "#EA4335",
    emoji: "⚡",
    sections: [
      {
        heading: "What I look at",
        points: [
          "Cold and warm startup, including SDKs that initialise too early",
          "Jank in lists, animations and Compose screens",
          "ANRs and crashes reported in Android vitals",
          "Memory leaks, large bitmaps and background work",
          "App size, R8 configuration and Baseline Profiles",
        ],
      },
      {
        heading: "What you receive",
        text: "A baseline measurement, a ranked list of problems with the expected benefit of each fix, the code changes, and a benchmark your team can keep running.",
      },
    ],
    faqs: [
      { q: "Can you promise a specific improvement?", a: "Not before measuring. After the first review I can tell you which problems are worth fixing and what I expect from each one." },
      { q: "Do you need our full source code?", a: "For fixes, yes. A first look can start from a release build and read access to Play Console vitals." },
    ],
    reading: { label: "My Android performance checklist", href: "/blog/android-performance-checklist" },
  },
  {
    slug: "kotlin-multiplatform-app-development",
    name: "Kotlin Multiplatform apps",
    title: "Kotlin Multiplatform App Development (Android & iOS)",
    description:
      "Kotlin Multiplatform app development for Android and iOS. Share networking, data and business logic in Kotlin and keep a native feel on both platforms.",
    keywords: ["Kotlin Multiplatform development", "KMP app development", "cross-platform app development", "Android and iOS app development"],
    h1: "Kotlin Multiplatform",
    accent: "apps",
    intro:
      "One Kotlin codebase for the logic that must behave the same on Android and iOS, with the user interface native or shared, whichever suits the product.",
    color: "#9b5cf6",
    emoji: "🔗",
    sections: [
      {
        heading: "When it is a good fit",
        points: [
          "You already have a Kotlin Android app and need iOS",
          "Rules, validation or sync logic keep drifting apart between platforms",
          "You need native camera, media or background features on both sides",
        ],
      },
      {
        heading: "When I would suggest something else",
        text: "If you only need Android, stay fully native. If your team is strong in React or Dart and the app is mostly forms and lists, React Native or Flutter may be faster for you. I would rather say so at the start.",
      },
      {
        heading: "How to begin",
        text: "Pick one module, often networking or validation, share it, and ship it inside both apps. That shows how the tooling fits your team before you commit to more.",
      },
    ],
    faqs: [
      { q: "Does Kotlin Multiplatform replace Swift?", a: "Not necessarily. Many teams keep SwiftUI for the interface and share only the logic. Compose Multiplatform is there if you want to share the interface too." },
      { q: "Can we add it to an existing app?", a: "Yes. A shared module is consumed like any other library on Android and as a framework on iOS." },
    ],
    reading: { label: "All Android and Kotlin articles", href: "/blog" },
  },
  {
    slug: "hire-mobile-app-developer",
    name: "Hire a mobile app developer",
    title: "Hire a Mobile App Developer (Remote, India)",
    description:
      "Hire a mobile app developer with 10+ years of experience. Android in Kotlin, shared Android and iOS code, Google certified, working remotely from India.",
    keywords: ["hire mobile app developer", "hire mobile app developer India", "mobile app developer for hire", "remote mobile app developer", "freelance mobile app developer", "hire Android developer"],
    h1: "Hire a",
    accent: "mobile app developer",
    intro:
      "I am Kartik Setia, a mobile app developer since 2015 with Android as my speciality. I have worked from India with a London-based product team, and remotely on video-first field apps.",
    color: "#F9AB00",
    emoji: "🤝",
    sections: [
      {
        heading: "Ways to work together",
        points: [
          "A defined project, such as a new app or a major feature",
          "A code and architecture review with a written report",
          "Focused help on performance, CameraX, video or a Compose migration",
          "Mentoring and pull request reviews for your Android team",
        ],
      },
      {
        heading: "Background you can check",
        points: [
          "Vyn SmartVideoNotes at Vyntelligence, available on Google Play",
          "Winsight at humanLearning, from 2015 to 2020",
          "Google Associate Android Developer certification, 2018",
          "Droidcon organising team since 2019, speaker and hackathon judge",
        ],
      },
    ],
    faqs: [
      { q: "Can I hire you for both Android and iPhone apps?", a: "Yes, where Kotlin Multiplatform fits: the logic is shared and each platform gets a suitable interface. For an iPhone-only app, a dedicated iOS developer is the better choice." },
      { q: "Which time zones do you work with?", a: "I am in India (IST). That overlaps well with the UK and Europe, and with the US East Coast in their morning." },
      { q: "Will you sign an NDA?", a: "Yes, we can agree an NDA before you share code or designs." },
      { q: "How do we start?", a: "Send a short note about the app, the problem and your timeline. I will reply with questions or suggest a call." },
    ],
    reading: { label: "More about my background", href: "/biography" },
  },
];

export const servicesHubFaqs = [
  { q: "What do your mobile app development services include?", a: "Planning, native Android development in Kotlin, Jetpack Compose UI, Kotlin Multiplatform for shared Android and iOS logic, performance work, and Play Store release." },
  { q: "Do you build iPhone apps?", a: "Android is my speciality. For products that need both, I use Kotlin Multiplatform to share the logic, with a native or shared interface on iOS." },
  { q: "How long does it take to build a mobile app?", a: "It depends on the features, integrations and how settled the design is. I give an estimate per feature after we have agreed the scope, so you can see what each part costs in time." },
  { q: "Who will I be working with?", a: "Me, Kartik. I plan the work, write the code and reply to your messages." },
];
