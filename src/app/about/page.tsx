import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

const TIMELINE = [
  { when: "Since Sep 2026", role: "Cybersecurity Analyst Trainee", place: "10Alytics", text: "Building a security lab, writing detection rules and investigating network traffic." },
  { when: "From Jul 2026", role: "Product Designer and Full-Stack Engineer (contract)", place: "The Outback Grill", text: "Took an ordering platform from first plan to launch on the web, iPhone and Android.", href: "/projects/the-outback-grill" },
  { when: "Since 2026", role: "Creative Technologist", place: "Thunderboy", text: "My independent practice: brands, websites and apps for clients and collaborators." },
  { when: "Since Nov 2024", role: "Software Engineer and Brand Designer", place: "Jamination Zone Ltd", text: "Built a searchable document portal and led the brand design." },
  { when: "Mar to Sep 2024", role: "Front-End Developer", place: "Fasyl Technology Group", text: "Built responsive pages and reusable components." },
  { when: "Oct 2023 to Feb 2024", role: "Front-End Developer Intern", place: "Tech Studio Academy", text: "Helped move older code to React and Next.js." },
];

const VALUES = [
  { title: "It should make sense.", text: "You know where you are and what you can do, without working for it." },
  { title: "It should feel considered.", text: "Type, colour and motion support the idea. They never fight for attention." },
  { title: "It should hold up.", text: "Fast, accessible, secure, and easy for the next person to continue." },
];

export default function AboutPage() {
  return (
    <>
      <section className="site-shell grid gap-10 pb-20 pt-32 md:grid-cols-12 md:items-center md:gap-8 md:pb-32 md:pt-40">
        <h1 className="hero-title display-heading text-[clamp(3.25rem,7.6vw,7rem)] md:col-span-7">
          <span>I don’t stay</span> <span>in one lane.</span>
        </h1>
        <div className="portrait relative aspect-[4/5] md:col-span-5 md:row-span-2">
          <Image src="/assets/profile-pic.webp" alt="Kelechi Alexander Ugoh" fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="max-w-xl space-y-6 text-lg leading-8 text-white/85 md:col-span-7 md:self-start md:text-xl md:leading-9">
          <p>I&apos;m Kelechi Alexander Ugoh. Call me Alex. I shape brands, design interfaces, and build the websites and apps behind them, often on the same project.</p>
          <p>I&apos;m also training in security with 10Alytics, because something people trust with their orders, money and details has to be safe as well as good-looking.</p>
          <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="button-primary">Read my résumé<span className="sr-only"> (PDF, opens in a new tab)</span></a>
        </div>
      </section>

      <section aria-labelledby="path-heading" className="site-shell pb-24 md:pb-36">
        <h2 id="path-heading" className="display-heading text-[clamp(3rem,8vw,7rem)]">So far</h2>
        <ol className="mt-10 md:mt-14">
          {TIMELINE.map(({ when, role, place, text, href }) => (
            <li key={place} className="skill-row grid gap-x-8 gap-y-2 py-7 md:grid-cols-12 md:py-9">
              <p className="text-base text-white/65 md:col-span-2 md:pt-1.5">{when}</p>
              <div className="md:col-span-5">
                <h3 className="font-display text-3xl font-bold leading-tight">{place}</h3>
                <p className="mt-1 text-lg text-white/85">{role}</p>
              </div>
              <div className="text-lg leading-7 text-white/80 md:col-span-5 md:pt-1">
                <p>{text}</p>
                {href && <Link href={href} className="text-link mt-2">Read the case study</Link>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="values-heading" className="bg-warm text-carbon">
        <div className="site-shell py-20 md:py-32">
          <h2 id="values-heading" className="text-lg font-bold md:text-xl">What I hold my work to</h2>
          <ul className="mt-10 space-y-12 md:mt-14 md:space-y-16">
            {VALUES.map(({ title, text }) => (
              <li key={title} className="value">
                <h3 className="display-heading text-[clamp(2.75rem,8vw,7rem)]">{title}</h3>
                <p className="mt-4 max-w-xl text-lg leading-8 md:text-xl">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell grid gap-6 py-24 md:grid-cols-12 md:gap-8 md:py-36">
        <h2 className="display-heading text-[clamp(2.75rem,6vw,5.5rem)] md:col-span-6">Away from the screen</h2>
        <p className="max-w-xl text-lg leading-8 text-white/85 md:col-span-6 md:pt-3 md:text-xl md:leading-9">
          Music, cinema, movement, plants and African storytelling. They teach me rhythm, mood and detail, and all of it finds its way back into the work.
        </p>
      </section>

      <section className="closing bg-voltage text-carbon">
        <div className="site-shell flex flex-col items-start gap-10 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <h2 className="display-heading text-[clamp(3rem,9vw,8rem)]">Come say hello.</h2>
          <Link href="/contact" className="button-dark shrink-0">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
