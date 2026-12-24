import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="site-shell flex min-h-[90svh] flex-col justify-center pb-20 pt-32">
      <h1 className="hero-title display-heading !leading-[0.95] text-[clamp(4rem,15vw,12rem)]"><span>Lost in<br />space.</span></h1>
      <p className="mt-8 max-w-lg text-lg leading-8 text-white/85 md:text-xl md:leading-9">This page isn&apos;t here. The link may be old, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link href="/" className="button-primary">Go home</Link>
        <Link href="/projects" className="text-link">See the work</Link>
      </div>
    </section>
  );
}
