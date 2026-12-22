import type { MetadataRoute } from "next";
import { meta, profile } from "@/content/site";

export const dynamic = "force-static";

/** Lets the site be added to a home screen with the avatar as its icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: meta.title,
    short_name: `${profile.short} Tehseen`,
    description: meta.description,
    start_url: "/",
    display: "browser",
    background_color: "#0f1115",
    theme_color: "#0f1115",
    icons: [
      { src: "/icons/avatar-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/avatar-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
