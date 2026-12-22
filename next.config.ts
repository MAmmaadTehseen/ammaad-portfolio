import type { NextConfig } from "next";

/** Old project URLs that search engines may still hold. */
const MOVED: Record<string, string> = {
  em: "/#work",
  "psx-tracker": "/#work",
  samosa: "/work/rain-alert",
  "samosa-rain-alert": "/work/rain-alert",
  // the meeting automation is now told as one project with the meeting platform
  "meeting-automation": "/work/ai-meeting-platform",
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // AVIF first: the portrait is the heaviest byte on the page and the LCP
  // candidate on home, and AVIF roughly halves it against WebP
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...Object.entries(MOVED).map(([slug, destination]) => ({
        source: `/work/${slug}`,
        destination,
        permanent: true,
      })),
      // the site is one page now: the old section pages land on their section.
      // Temporary, so browsers do not cache it for good in case they return.
      ...["work", "about", "contact"].map((section) => ({
        source: `/${section}`,
        destination: `/#${section}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
