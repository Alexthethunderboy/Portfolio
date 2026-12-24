import Image from "next/image";
import Link from "next/link";
import { MAIN_PROJECT_IDS, type Project } from "@/data/portfolio";
import { CATEGORY_LABELS } from "@/lib/project";

export default function ProjectList({ projects }: { projects: Project[] }) {
  const main = MAIN_PROJECT_IDS.flatMap((id) => projects.find((project) => project.id === id) ?? []);
  const more = projects.filter((project) => !MAIN_PROJECT_IDS.includes(project.id));

  return (
    <>
      <section className="site-shell pb-12 pt-32 md:pb-16 md:pt-44">
        <h1 className="hero-title display-heading text-[clamp(5rem,20vw,15rem)]"><span>Work</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl md:leading-9">
          Brands, websites, apps and security work. Some for clients and collaborators, some for myself.
        </p>
      </section>

      <section aria-label="Main projects" className="site-shell grid gap-x-8 gap-y-16 pb-20 md:grid-cols-2 md:gap-y-24 md:pb-32">
        {main.map((project, index) => (
          <Link key={project.id} id={project.id} href={`/projects/${project.id}`} className={`work-tile block scroll-mt-24 ${index === 0 || index === main.length - 1 ? "md:col-span-2" : ""}`}>
            <div className="work-picture relative aspect-video">
              <Image src={project.thumbnail} alt="" fill priority={index === 0} sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-top" />
            </div>
            <h2 className={`display-heading mt-6 ${index === 0 ? "text-[clamp(2.5rem,8vw,7rem)]" : "text-[clamp(2.5rem,4.2vw,3.75rem)]"}`}><span className="work-name">{project.title}</span></h2>
            <p className="mt-4 max-w-xl text-lg leading-7 text-white/85">{project.part ?? project.oneLiner}</p>
            <p className="mt-2 text-base text-white/65">{[CATEGORY_LABELS[project.category], project.year].filter(Boolean).join(", ")}</p>
          </Link>
        ))}
      </section>

      <section aria-labelledby="more-heading" className="site-shell pb-20 md:pb-32">
        <h2 id="more-heading" className="display-heading text-[clamp(3rem,8vw,7rem)]">More work</h2>
        <ul className="mt-10">
          {more.map((project) => (
            <li key={project.id} id={project.id} className="more-row skill-row scroll-mt-24">
              <Link href={`/projects/${project.id}`} className="grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-12">
                <h3 className="font-display text-3xl font-bold md:col-span-4"><span className="work-name">{project.title}</span></h3>
                <p className="text-lg leading-7 text-white/80 md:col-span-6">{project.oneLiner}</p>
                <p className="text-base text-white/65 md:col-span-2 md:text-right">{CATEGORY_LABELS[project.category]}</p>
              </Link>
              {project.thumbnail && <Image src={project.thumbnail} alt="" width={400} height={225} className="more-picture" />}
            </li>
          ))}
        </ul>
      </section>

      <section className="closing bg-voltage text-carbon">
        <div className="site-shell flex flex-col items-start gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <h2 className="display-heading text-[clamp(3rem,9vw,8rem)]">Ask me about the work.</h2>
          <Link href="/contact" className="button-dark shrink-0">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
