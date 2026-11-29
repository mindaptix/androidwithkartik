export type ExperienceArea = {
  title: string;
  description: string;
  highlights: string[];
};

export const experienceAreas: ExperienceArea[] = [
  {
    title: "Android app development (8 yrs)",
    description:
      "Kotlin/Java Android development with pragmatic architecture, polished UI, and production stability.",
    highlights: ["Kotlin / Java", "Jetpack Compose", "CameraX", "ExoPlayer"],
  },
  {
    title: "Performance & reliability",
    description:
      "Profiling, load-time improvements, jank reduction, and crash/ANR triage for real-world production apps.",
    highlights: ["Startup & load-time work", "Crash/ANR investigation", "Memory & leaks", "Metrics + iteration"],
  },
  {
    title: "Architecture & migrations",
    description:
      "Incremental refactors and migrations that keep shipping safe — modernizing the stack without breaking delivery.",
    highlights: ["RxJava → LiveData", "RxJava → Flow", "Modularization", "Code review"],
  },
];
