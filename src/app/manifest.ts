import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name.en,
    short_name: "LFMC Latur",
    description: site.tagline.en,
    start_url: "/en",
    display: "standalone",
    background_color: "#faf8fc",
    theme_color: "#46307a",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
