import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/TbIcons";
import { CATEGORY_LABELS } from "@/lib/project";
import type { Project } from "@/data/portfolio";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="selected-work-heading" className="py-12 md:py-16">
      <div className="site-shell">
        <div className="mx-auto mb-8 max-w-2xl sm:mb-12 text-center">
          <p className="meta-label text-voltage">Selected work</p>
          <h2 id="selected-work-heading" className="display-heading mt-4 text-[clamp(2.25rem,5vw,4rem)]">
            A few things I&apos;ve built.
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Restaurants, filmmakers, growing businesses, and a few ideas of my own.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const isLead = index === 0;
            return (
              <Link
                key={project.id}
                href={`/projects#${project.id}`}
                className={`surface-panel group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] ${isLead ? "md:col-span-2" : ""}`}
              >
                <div className={`relative aspect-[16/9] bg-storm ${isLead ? "md:aspect-[2/1]" : ""}`}>
                  <Image src={project.thumbnail} alt={`${project.title} project preview`} fill sizes={isLead ? "100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover object-top" />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="meta-label text-white/65">{CATEGORY_LABELS[project.category]} · {project.year}</p>
                  <div className="mt-2 flex items-start justify-between gap-5">
                    <h3 className="font-display text-3xl font-bold leading-tight">{project.title}</h3>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-white/85 transition-colors group-hover:bg-voltage group-hover:text-carbon group-focus-visible:bg-voltage group-focus-visible:text-carbon">
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </span>
                  </div>
                  <p className="mt-3 flex-1 leading-7 text-white/70">{project.oneLiner}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.techStack.slice(0, 3).map((tag) => (
                      <li key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/projects" className="button-secondary">
            See all projects <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
