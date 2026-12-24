import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PROJECTS } from "@/data/portfolio";
import { CATEGORY_LABELS } from "@/lib/project";
import CredoMark from "./CredoMark";

interface Tile {
  id: string;
  span: string;
  picture: ReactNode;
}

const TILES: Tile[] = [
  { id: "credoreach", span: "md:col-span-7", picture: <LogoChoice /> },
  { id: "drawn", span: "md:col-span-5", picture: <Picture src="/home/drawn.webp" /> },
  { id: "kan-powers", span: "md:col-span-5", picture: <Picture src="/home/kan-powers.webp" /> },
  { id: "jamin-ugoh", span: "md:col-span-7", picture: <Picture src="/home/jamin-ugoh.webp" centre /> },
  { id: "orion-soc", span: "md:col-span-12", picture: <Picture src="/home/orion.webp" /> },
];

export default function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work">
      <Lead />
      <div className="site-shell grid gap-x-8 gap-y-16 pb-10 pt-16 md:grid-cols-12 md:gap-y-24 md:pt-28">
        {TILES.map(({ id, span, picture }) => {
          const project = PROJECTS.find((item) => item.id === id);
          if (!project) return null;
          return (
            <Link key={id} href={`/projects/${id}`} className={`work-tile block ${span}`}>
              <div className="work-picture relative aspect-[5/4] md:aspect-auto md:h-[clamp(22rem,42vw,38rem)]">{picture}</div>
              <h3 className="display-heading mt-6 text-[clamp(2.5rem,4.2vw,3.75rem)]"><span className="work-name">{project.title}</span></h3>
              <p className="mt-4 max-w-xl text-lg leading-7 text-white/85">{project.part}</p>
              <p className="mt-2 text-base text-white/65">{CATEGORY_LABELS[project.category]}</p>
            </Link>
          );
        })}
      </div>
      <div className="site-shell pb-16 md:pb-20">
        <Link href="/projects" className="text-link text-lg">See all {PROJECTS.length} projects</Link>
      </div>
    </section>
  );
}

function Picture({ src, centre = false }: { src: string; centre?: boolean }) {
  return <Image src={src} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className={`object-cover ${centre ? "object-center" : "object-left-top"}`} />;
}

/** The three CredoReach directions. The two that were turned down fade as the tile arrives. */
function LogoChoice() {
  return (
    <div className="logo-choice">
      <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeLinecap="round" stroke="#6B3DF2" strokeWidth="5.6">
        <path d="M 88.3 31.7 A 40 40 0 1 0 88.3 88.3 M 80 40.5 A 28 28 0 1 0 80 79.5 M 71.3 49.2 A 15.6 15.6 0 1 0 71.3 70.8" />
        <path d="M 60 60 H 96" stroke="#17141F" strokeWidth="6" />
      </svg>
      <CredoMark ring="#6B3DF2" beam="#17141F" />
      <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="#6B3DF2" strokeWidth="9.5">
        <path d="M 88.3 31.7 A 40 40 0 1 0 88.3 88.3" />
        <path d="M 66 36 V 85.5 M 66 36 H 85.5 C 105 36 105 63 85.5 63 H 66 M 84 63 L 103 87" stroke="#17141F" strokeWidth="5.6" />
      </svg>
    </div>
  );
}

function Lead() {
  return (
    <article className="overflow-hidden bg-warm text-carbon">
      <div className="site-shell py-16 md:py-28">
        <h2 className="display-heading text-[clamp(3rem,10.4vw,9.25rem)]">The Outback Grill</h2>
        <div className="relative mt-8 pb-16 md:mt-12 md:pb-24">
          <Image src="/home/outback-laptop.webp" alt="Ordering suya on The Outback Grill website" width={1600} height={1000} className="lead-laptop w-[92%] md:w-[88%]" />
          <Image src="/home/outback-phone.webp" alt="The Outback Grill menu on a phone" width={780} height={1065} className="lead-phone absolute bottom-0 right-0 w-[32%] border-4 border-warm md:w-[25%] md:border-[10px]" />
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <p className="text-xl leading-8 md:col-span-7 md:text-2xl md:leading-9">
            Restaurant ordering on the web, iPhone and Android, with the tools staff use to run every order. I planned, designed, built and secured all of it.
          </p>
          <div className="md:col-span-4 md:col-start-9">
            <dl className="grid grid-cols-[6rem_1fr] gap-y-3 text-base">
              <dt className="text-carbon/70">Role</dt><dd>Product Designer and Full-Stack Engineer</dd>
              <dt className="text-carbon/70">Launched</dt><dd>December 2026</dd>
              <dt className="text-carbon/70">Built with</dt><dd>Next.js, Expo, Supabase</dd>
            </dl>
            <Link href="/projects/the-outback-grill" className="text-link mt-4">Read the case study</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
