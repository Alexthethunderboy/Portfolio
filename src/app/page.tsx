import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/layout/Hero";
import SelectedWork from "@/components/layout/SelectedWork";
import WhatIDo from "@/components/layout/WhatIDo";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function Homepage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <WhatIDo />
      <section className="closing bg-voltage text-carbon">
        <div className="site-shell flex flex-col items-start gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-36">
          <h2 className="display-heading max-w-5xl text-balance text-[clamp(3rem,9vw,8rem)]">Tell me what you’re working on.</h2>
          <Link href="/contact" className="button-dark shrink-0">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
