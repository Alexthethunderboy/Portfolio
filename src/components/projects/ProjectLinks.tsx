import type { Project } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/ui/TbIcons";

/** One main button, then plain links. */
export default function ProjectLinks({ project, dark = false }: { project: Project; dark?: boolean }) {
  const links = [
    ...(project.liveUrl ? [{ label: "Visit the live site", url: project.liveUrl }] : []),
    ...(project.storeLinks ?? []),
    ...(project.githubUrl ? [{ label: "Source code", url: project.githubUrl }] : []),
  ];
  if (!links.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      {links.map(({ label, url }, index) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={index ? "text-link" : `${dark ? "button-dark" : "button-primary"} gap-2`}>
          {label}
          {index === 0 && <ArrowUpRight aria-hidden="true" size={18} />}
          <span className="sr-only"> for {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
