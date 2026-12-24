import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import NextProject from "@/components/projects/NextProject";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { PROJECTS } from "@/data/portfolio";
import { getProjects } from "@/lib/get-projects";
import { getShortTechLabel } from "@/lib/project";
import { projectMetadata } from "@/lib/project-metadata";

export const revalidate = 60;

interface Props { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }));
}

async function findProject({ params }: Props) {
  const { id } = await params;
  return (await getProjects()).find((project) => project.id === id) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return projectMetadata(await findProject(props));
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const story = project.notes && [
    { title: "The aim", text: project.notes.aim },
    { title: "What I did", text: project.notes.approach },
    { title: "Where it stands", text: project.notes.status },
  ];

  return (
    <article>
      <header className="site-shell pb-10 pt-32 md:pb-14 md:pt-44">
        <h1 className="hero-title display-heading text-[clamp(3rem,11vw,10rem)]"><span>{project.title}</span></h1>
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <p className="max-w-2xl text-xl leading-8 text-white/85 md:col-span-7 md:text-2xl md:leading-10">{project.oneLiner}</p>
          <div className="md:col-span-5"><ProjectLinks project={project} /></div>
        </div>
      </header>

      {project.thumbnail && (
        <div className="site-shell">
          <div className="work-picture relative aspect-video">
            <Image src={project.thumbnail} alt={`${project.title}, main view`} fill priority sizes="100vw" className="object-cover object-top" />
          </div>
        </div>
      )}

      <dl className="site-shell pb-20 pt-16 md:pb-32 md:pt-24">
        {story?.map(({ title, text }) => (
          <div key={title} className="skill-row grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <dt className="display-heading text-4xl md:col-span-5 md:text-5xl">{title}</dt>
            <dd className="max-w-2xl text-lg leading-8 text-white/85 md:col-span-7 md:text-xl md:leading-9">{text}</dd>
          </div>
        ))}
        {project.techStack.length > 0 && (
          <div className="skill-row grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <dt className="display-heading text-4xl md:col-span-5 md:text-5xl">Made with</dt>
            <dd className="text-lg leading-8 text-white/85 md:col-span-7 md:text-xl">{project.techStack.map(getShortTechLabel).join(", ")}</dd>
          </div>
        )}
      </dl>

      <NextProject after={project.id} />
    </article>
  );
}
