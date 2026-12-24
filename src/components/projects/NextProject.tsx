import Link from "next/link";
import { MAIN_PROJECT_IDS, PROJECTS } from "@/data/portfolio";

/** Leads to the next main project, and back to the first after the last. */
export default function NextProject({ after }: { after: string }) {
  const nextId = MAIN_PROJECT_IDS[(MAIN_PROJECT_IDS.indexOf(after) + 1) % MAIN_PROJECT_IDS.length];
  const next = PROJECTS.find((project) => project.id === nextId);
  if (!next) return null;

  return (
    <Link href={`/projects/${next.id}`} className="next-project closing block bg-voltage text-carbon">
      <span className="site-shell block py-16 md:py-24">
        <span className="text-lg font-bold">Next project</span>
        <span className="display-heading mt-3 block text-[clamp(3rem,10vw,9rem)]"><span className="work-name">{next.title}</span></span>
      </span>
    </Link>
  );
}
