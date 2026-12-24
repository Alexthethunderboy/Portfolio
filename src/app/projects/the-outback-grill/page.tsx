import Image from "next/image";
import NextProject from "@/components/projects/NextProject";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { PROJECTS } from "@/data/portfolio";
import { projectMetadata } from "@/lib/project-metadata";
import OneSetOfRules from "./OneSetOfRules";

const project = PROJECTS.find(({ id }) => id === "the-outback-grill")!;

export const metadata = projectMetadata(project);

const FACTS = [
  ["Role", "Product Designer and Full-Stack Engineer (contract)"],
  ["Scope", "Planning, design, website, phone apps, staff tools, security and launch"],
  ["First plan to launch", "July to December 2026"],
  ["Built with", "Next.js, Expo, React Native, Supabase, Paystack"],
];

const SCREENS = [
  { src: "/projects/outback/menu.webp", title: "Choose", text: "Clear photos and prices, with every section one tap away.", alt: "The menu on a phone, with photos and prices for grilled dishes" },
  { src: "/projects/outback/dish.webp", title: "Make it yours", text: "Change the portion and the button shows the new price straight away.", alt: "The suya page on a phone, with 3,500 naira on the add to basket button" },
  { src: "/projects/outback/basket.webp", title: "Check the order", text: "Delivery, pickup or dine in, changed in one tap from the basket.", alt: "The basket on a phone, with buttons to switch to pickup or dine in" },
];

const SAFETY = [
  ["Limited access", "People see what their role needs. Staff tools are separate from the customer website."],
  ["Checked on the server", "Prices and permissions are decided by the service, never trusted from the screen."],
  ["Protected payments", "Customers pay through Paystack."],
];

export default function OutbackCaseStudy() {
  return (
    <article>
      <header className="overflow-hidden bg-warm pt-28 text-carbon md:pt-40">
        <div className="site-shell">
          <h1 className="hero-title display-heading text-[clamp(3rem,10.4vw,9.25rem)]"><span>The Outback Grill</span></h1>
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <p className="text-xl leading-8 md:col-span-7 md:text-2xl md:leading-10">
              Customers in Uyo order for delivery, pickup or dine in on the web, iPhone and Android. Staff run every order from one place. I designed and built all of it.
            </p>
            <div className="md:col-span-5"><ProjectLinks project={project} dark /></div>
          </div>
          <div className="case-lead relative mt-12 md:mt-20">
            <Image src="/home/outback-laptop.webp" alt="Ordering suya on The Outback Grill website" width={2400} height={1500} priority className="w-full" />
          </div>
        </div>
      </header>

      <dl className="site-shell grid gap-x-8 gap-y-6 py-16 text-lg sm:grid-cols-2 md:grid-cols-4 md:py-20">
        {FACTS.map(([name, value]) => (
          <div key={name}><dt className="text-white/65">{name}</dt><dd className="mt-1 leading-7">{value}</dd></div>
        ))}
      </dl>

      <section className="site-shell grid gap-6 pb-20 md:grid-cols-12 md:gap-8 md:pb-32">
        <h2 className="display-heading text-[clamp(2.75rem,6vw,5.5rem)] md:col-span-6">Four places for one mistake to hide</h2>
        <p className="max-w-xl text-lg leading-8 text-white/85 md:col-span-6 md:pt-3 md:text-xl md:leading-9">
          The website, the iPhone and Android apps and the staff dashboard all touch the same order. If each one works out prices, options and fees by itself, sooner or later they disagree, and a customer finds out at checkout.
        </p>
      </section>

      <section className="bg-warm text-carbon">
        <div className="site-shell py-20 md:py-32">
          <h2 className="display-heading max-w-5xl text-[clamp(2.75rem,8vw,7rem)]">One restaurant, one set of rules</h2>
          <p className="mb-12 mt-6 max-w-2xl text-lg leading-8 md:mb-16 md:text-xl md:leading-9">
            So the ordering rules are written once, and every screen shares them. Change the order and see.
          </p>
          <OneSetOfRules />
        </div>
      </section>

      <section className="site-shell py-20 md:py-32">
        <h2 className="display-heading text-[clamp(2.75rem,8vw,7rem)]">Hungry to ordered</h2>
        <ol className="mt-12 grid gap-14 sm:grid-cols-3 sm:gap-6 md:mt-16 md:gap-12">
          {SCREENS.map((screen) => (
            <li key={screen.title}>
              <Image src={screen.src} alt={screen.alt} width={780} height={1688} className="phone-screen w-full" />
              <h3 className="mt-6 font-display text-3xl font-bold">{screen.title}</h3>
              <p className="mt-2 text-lg leading-7 text-white/80">{screen.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="site-shell pb-20 md:pb-32">
        <h2 className="display-heading mb-10 text-[clamp(2.75rem,8vw,7rem)]">Kept safe</h2>
        <dl>
          {SAFETY.map(([name, text]) => (
            <div key={name} className="skill-row grid gap-3 py-8 md:grid-cols-12 md:gap-8">
              <dt className="font-display text-3xl font-bold md:col-span-5">{name}</dt>
              <dd className="max-w-2xl text-lg leading-8 text-white/85 md:col-span-7 md:text-xl">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="site-shell grid gap-6 pb-24 md:grid-cols-12 md:gap-8 md:pb-36">
        <h2 className="display-heading text-[clamp(2.75rem,6vw,5.5rem)] md:col-span-6">Live in December</h2>
        <div className="md:col-span-6 md:pt-3">
          <p className="mb-8 max-w-xl text-lg leading-8 text-white/85 md:text-xl md:leading-9">
            The website and iPhone app launched in December 2026, with Google Play the same month. Real customers can order today.
          </p>
          <ProjectLinks project={project} />
        </div>
      </section>

      <NextProject after={project.id} />
    </article>
  );
}
