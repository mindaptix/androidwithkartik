export const siteConfig = {
  name: "AndroidWithKartik",
  /** Shown as the domain in the logo and share images. */
  domain: "AndroidWithKartik.com",
  title: "Mobile App Developer for Hire | Kartik Setia, AndroidWithKartik",
  description:
    "Hire Kartik Setia, a senior mobile app developer in India with 10+ years of experience. Android apps in Kotlin, Kotlin Multiplatform for Android and iOS, and app performance.",
  url: "https://androidwithkartik.com",
  email: "kartiksetia@gmail.com",
  /** Google Analytics 4 measurement ID (public, safe to commit). */
  gaId: "G-L29754WFJ3",
  links: {
    github: "https://github.com/kartiksetia",
    linkedin: "https://linkedin.com/in/kartik-setia-b91a0078",
    stackoverflow: "https://stackoverflow.com/users/4613372/kartik-setia",
    facebook: "https://fb.me/kartik.setia1",
    twitter: "",
    instagram: "https://www.instagram.com/iamkartiksetia/",
    instagramPro: "https://www.instagram.com/androidwithkartik/",
    youtube: "https://www.youtube.com/@iamkartiksetia",
    medium: "https://medium.com/@kartiksetia",
  },
} as const;

export type SiteConfig = typeof siteConfig;

