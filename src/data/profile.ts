export type ProfileExperience = {
  company: string;
  title: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

export type ProfileProject = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
};

export const profile = {
  name: "Kartik Setia",
  headlineRole: "Mobile App Developer",
  location: "Gurgaon, India",
  email: "kartiksetia@gmail.com",
  links: {
    linkedin: "https://linkedin.com/in/kartik-setia-b91a0078",
    github: "https://github.com/kartiksetia",
    stackoverflow: "https://stackoverflow.com/users/4613372/kartik-setia",
    facebook: "https://fb.me/kartik.setia1",
    handle: "@iamkartiksetia",
  },
  summary:
    "Software Engineer (Android) with 10+ years of experience building Android applications and SDKs in Kotlin/Java. Focused on video, performance, stability, and pragmatic architecture.",
  stats: [
    { label: "Years experience", value: "10+" },
    { label: "Primary stack", value: "Kotlin / Java" },
    { label: "Focus areas", value: "Video · Perf · Stability" },
  ],
  recognition: [
    {
      title: "Associate Android Developer Certification",
      year: "2018",
      issuer: "Google",
    },
  ],
  skills: [
    "Kotlin",
    "Java",
    "Android SDK",
    "Jetpack Compose",
    "RxJava",
    "Coroutines",
    "Dagger2",
    "CameraX",
    "ExoPlayer",
    "Google ML Kit",
    "TensorFlow Lite",
    "AWS QuickSight",
  ],
  experience: [
    {
      company: "Vyntelligence",
      title: "Sr. Software Product Engineer",
      location: "Gurugram, Haryana, India",
      start: "2020",
      end: "Present",
      bullets: [
        "Developed a video-first mobile app for capturing/organizing mission‑critical moments and enabled seamless video sharing.",
        "Improved app load times by 50%, resulting in a 20% increase in user satisfaction (reported in resume).",
        "Integrated CameraX and built features for video recording and playback.",
        "Migrated networking and data layer from RxJava2 to LiveData and Kotlin Flow.",
      ],
    },
    {
      company: "HumanLearning-UK",
      title: "Android Developer",
      location: "Gurugram, Haryana, India",
      start: "2015",
      end: "2020",
      bullets: [
        "Developed and maintained Winsight, a learning and development app for various clients.",
        "Built and maintained core features across authentication, content delivery, offline access, and reporting (as described in resume).",
      ],
    },
    {
      company: "StalkBuyLove (STALKBUYLOVE - India's Online Shopping Store)",
      title: "Android Developer",
      start: "2015",
      end: "2015",
      bullets: [
        "Built and maintained the Android shopping app (Android 4.0+).",
        "Worked on payment integration and product listing/checkout flows (as described in resume).",
      ],
    },
    {
      company: "Cwide Softech Pvt Ltd",
      title: "Android Developer Intern",
      start: "2015",
      end: "2015",
      bullets: [
        "Android internship focused on shipping features and learning production development workflows.",
      ],
    },
  ] satisfies ProfileExperience[],
  projects: [
    {
      name: "Winsight (HumanLearning)",
      description:
        "Learning & development app built for client training programs (per resume).",
      tags: ["Android", "Kotlin/Java"],
      href: "https://apkpure.com/winsight/com.humanlearning.winsight",
    },
    {
      name: "Quotum",
      description:
        "A travel app I built myself that connects nearby travellers.",
      tags: ["Android", "Java"],
      href: "https://www.quotumapp.com",
    },
    {
      name: "StalkBuyLove",
      description:
        "E‑commerce shopping app (Android 4.0+) with payments and browsing flows (per resume).",
      tags: ["Android", "Java"],
      href: "https://stalkbuylove.in.aptoide.com/app",
    },
  ] satisfies ProfileProject[],
  companies: [
    "Vyntelligence",
    "HumanLearning-UK",
    "Google",
    "Quotum",
    "StalkBuyLove",
  ],
  testimonials: [
    {
      quote:
        "[Testimonial quote placeholder — add a real quote from a manager/client.]",
      name: "[Name]",
      title: "[Role], [Company]",
    },
    {
      quote:
        "[Testimonial quote placeholder — add a real quote from a teammate/collaborator.]",
      name: "[Name]",
      title: "[Role], [Company]",
    },
  ],
} as const;

