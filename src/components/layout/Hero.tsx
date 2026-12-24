"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { SITE } from "@/data/site";
import CredoMark from "./CredoMark";

type Scene = "design" | "build" | "secure";

const SCENES: Record<Scene, { project: string; note: string; href: string }> = {
  design: { project: "CredoReach", note: "the logo I designed", href: "/projects/credoreach" },
  build: { project: "The Outback Grill", note: "website and apps", href: "/projects/the-outback-grill" },
  secure: { project: "Orion SOC", note: "evidence before action", href: "/projects/orion-soc" },
};

export default function Hero() {
  const [scene, setScene] = useState<Scene | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  function choose(next: Scene, event: MouseEvent<HTMLButtonElement>) {
    // A mouse has already picked the word by hovering. Touch and keyboard toggle it.
    const byMouse = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
    setScene(!byMouse && scene === next ? null : next);
  }

  /** The planet and portrait shift slightly against each other as the mouse moves. */
  function handleMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const style = sectionRef.current?.style;
    style?.setProperty("--shift-x", (event.clientX / window.innerWidth - 0.5).toFixed(3));
    style?.setProperty("--shift-y", (event.clientY / window.innerHeight - 0.5).toFixed(3));
  }

  function word(name: Scene) {
    return (
      <button
        type="button"
        className="hero-word"
        aria-pressed={scene === name}
        onPointerEnter={(event) => event.pointerType === "mouse" && setScene(name)}
        onClick={(event) => choose(name, event)}
      >
        {name}
      </button>
    );
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleMove}
      onPointerLeave={(event) => event.pointerType === "mouse" && setScene(null)}
      className="site-shell grid content-center gap-x-8 gap-y-7 pb-14 pt-24 md:grid-cols-12 md:pt-28 lg:min-h-[100svh]"
    >
      <h1 className="hero-title md:col-span-7 md:self-end display-heading text-[clamp(3.25rem,15.5vw,5rem)] md:text-[clamp(4rem,min(10vw,17svh),9.5rem)]">
        <span>I {word("design")} it, </span>
        <span>{word("build")} it and </span>
        <span>{word("secure")} it.</span>
      </h1>

      <figure className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:self-center">
        <div className="stage" data-scene={scene ?? "me"}>
          <div className="stage-me">
            <div className="planet" />
            <svg className="orbit" viewBox="0 0 400 500" aria-hidden="true"><path pathLength={1} d="M 6 318 A 200 52 -14 0 1 394 222" /><circle className="moon moon-back" r="9" /></svg>
            <Image src="/home/alex.webp" alt={`Portrait of ${SITE.founder}`} width={767} height={990} priority className="stage-portrait" />
            <svg className="orbit orbit-front" viewBox="0 0 400 500" aria-hidden="true"><path pathLength={1} d="M 394 222 C 420 300 40 440 6 318" /><circle className="moon moon-front" r="9" /></svg>
          </div>
          <div className="stage-scene bg-[#6B3DF2]" data-on={scene === "design"}>
            <CredoMark ring="#fff" beam="#fff" className="w-[78%]" />
          </div>
          <div className="stage-scene bg-warm" data-on={scene === "build"}>
            <Image src="/home/outback-laptop.webp" alt="" width={1600} height={1000} className="stage-laptop" />
            <Image src="/home/outback-phone.webp" alt="" width={780} height={1065} className="stage-phone" />
          </div>
          <div className="stage-scene bg-[#f3f0e8]" data-on={scene === "secure"}>
            <Image src="/home/orion-phone.webp" alt="" width={780} height={1000} className="stage-evidence" />
          </div>
        </div>
        <figcaption className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-base text-white/80" aria-live="polite">
          {scene ? (
            <>
              <span><strong className="text-white">{SCENES[scene].project}</strong>, {SCENES[scene].note}</span>
              <Link href={SCENES[scene].href} className="text-link">See it</Link>
            </>
          ) : (
            <><span>{SITE.founder}</span><span>Pick an underlined word</span></>
          )}
        </figcaption>
      </figure>

      <div className="md:col-span-7">
        <p className="max-w-lg text-lg leading-8 text-white/80">
          I&apos;m {SITE.preferredName}, a creative technologist. I design brands, build websites and mobile apps, and keep them safe once they&apos;re live.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="#work" className="button-primary">See the work</Link>
          <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="text-link">
            Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
