import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/portfolio";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/about", "/contact", ...PROJECTS.map(({ id }) => `/projects/${id}`)].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: path === "" || path === "/projects" ? "monthly" : "yearly",
    priority: path === "" ? 1 : path === "/projects" ? 0.9 : 0.7,
  }));
}
