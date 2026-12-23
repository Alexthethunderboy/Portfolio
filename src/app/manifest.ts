import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      { src: "/brand/icons/thunderboy-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icons/thunderboy-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
