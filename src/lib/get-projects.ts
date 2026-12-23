import { HIDDEN_PROJECT_IDS, PROJECTS, type Project } from "@/data/portfolio";
import { refinePortfolioCopy, toProjectId } from "@/lib/project";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

interface SanityProject {
  title?: string; oneLiner?: string; description?: string;
  techStack?: string[]; liveUrl?: string; githubUrl?: string;
  thumbnail?: Parameters<typeof urlForImage>[0];
}

function safeProjectUrl(value = ""): string {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch { return ""; }
}

/** Curated projects first, then any new project added in Sanity. */
export async function getProjects(): Promise<Project[]> {
  let rows: SanityProject[] = [];
  try {
    rows = await client.fetch<SanityProject[]>(`*[_type == "project"] | order(_createdAt desc) { title, oneLiner, description, techStack, liveUrl, githubUrl, thumbnail }`);
  } catch { /* Curated projects remain available when the CMS cannot load. */ }

  // Compare without punctuation: the CMS holds older spellings such as "Kan-Powers".
  const key = (value: string) => toProjectId(value).replace(/-/g, "");
  const seen = new Set([...PROJECTS.map((project) => project.id), ...HIDDEN_PROJECT_IDS].map(key));
  const additions: Project[] = [];
  for (const row of rows) {
    const title = row.title?.trim();
    if (!title || seen.has(key(title))) continue;
    seen.add(key(title));
    additions.push({
      id: toProjectId(title),
      title,
      category: "experiment",
      oneLiner: refinePortfolioCopy(row.oneLiner || row.description),
      techStack: row.techStack ?? [],
      thumbnail: row.thumbnail ? urlForImage(row.thumbnail).width(1200).fit("max").format("webp").url() : "",
      liveUrl: safeProjectUrl(row.liveUrl),
      githubUrl: safeProjectUrl(row.githubUrl),
    });
  }
  return [...PROJECTS, ...additions];
}
