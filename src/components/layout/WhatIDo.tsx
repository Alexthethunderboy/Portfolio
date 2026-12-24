import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";

const SKILLS = [
  { title: "Design", text: "I find the one idea a brand can stand on, then carry it through the logo, the type and every screen.", proof: ["credoreach", "unl-imitedart"] },
  { title: "Build", text: "Websites, mobile apps and the server behind them, tested before anyone has to rely on them.", proof: ["the-outback-grill", "drawn", "taxable"] },
  { title: "Secure", text: "Protected sign-in and clear limits on who can see what. I'm also training as a security analyst with 10Alytics.", proof: ["the-outback-grill", "orion-soc", "netcore"] },
] as const;

export default function WhatIDo() {
  return (
    <section aria-label="What I do" className="overflow-hidden">
      <dl className="site-shell pb-16 md:pb-28">
        {SKILLS.map((skill) => (
          <div key={skill.title} className="skill-row grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <dt className="skill-name display-heading text-[clamp(3.5rem,9vw,8rem)] md:col-span-6">{skill.title}</dt>
            <dd className="md:col-span-6">
              <p className="max-w-xl text-lg leading-8 md:text-xl md:leading-8">{skill.text}</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {PROJECTS.filter((project) => (skill.proof as readonly string[]).includes(project.id)).map((project) => (
                  <li key={project.id}><Link href={`/projects/${project.id}`} className="text-link">{project.title}</Link></li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
