import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // "About" became "Biography".
    return [
      { source: "/services/hire-android-developer", destination: "/services/hire-mobile-app-developer", permanent: true },
      { source: "/about", destination: "/biography", permanent: true },
      // Experience + Timeline became "Organization".
      { source: "/experience", destination: "/organization", permanent: true },
      { source: "/timeline", destination: "/organization", permanent: true },
    ];
  },
  images: {
    // 90 is used for the colour-graded journey photos so the grade isn't lost to compression.
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
