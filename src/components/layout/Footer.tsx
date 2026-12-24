import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/TbIcons";
import Link from "next/link";
import { SITE } from "@/data/site";
import BackgroundToggle from "./BackgroundToggle";

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-carbon">
      <div className="site-shell py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Link href="/" aria-label="Thunderboy home" className="inline-flex min-h-11 items-center">
              <Image
                src="/brand/logos/thunderboy-wordmark-white.svg"
                alt="Thunderboy"
                width={220}
                height={44}
                className="h-auto w-[170px]"
              />
            </Link>
          </div>

          <div className="flex flex-col gap-1 text-base sm:flex-row sm:gap-6">
            <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center gap-2 font-bold text-white/75 hover:text-white">
              Email me
            </a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-white/75 hover:text-white">
              GitHub <ArrowUpRight aria-hidden="true" size={18} className="shrink-0" />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-white/75 hover:text-white">
              LinkedIn <ArrowUpRight aria-hidden="true" size={18} className="shrink-0" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Thunderboy · {SITE.location}</p>
          <BackgroundToggle />
          <p>The independent practice of {SITE.founder}.</p>
        </div>
      </div>
    </footer>
  );
}
