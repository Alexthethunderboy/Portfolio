import { ArrowUpRight } from "@/components/ui/TbIcons";
import { SITE } from "@/data/site";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

// Without a Resend key the live form opens the visitor's email app. Local development pretends to send.
const canSend = Boolean(process.env.RESEND_API_KEY) || process.env.NODE_ENV === "development";
const [mailbox, host] = SITE.email.split("@");

export default function ContactPage() {
  return (
    <>
      <section className="site-shell pb-14 pt-32 md:pb-20 md:pt-44">
        <h1 className="hero-title display-heading text-[clamp(4rem,16vw,13rem)]"><span>Let’s talk</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 md:text-xl md:leading-9">
          A brand, a website, an app, a role on your team, or just a hello.
        </p>
      </section>

      <section aria-labelledby="email-heading" className="closing bg-voltage text-carbon">
        <div className="site-shell py-14 md:py-20">
          <h2 id="email-heading" className="text-lg font-bold">Email me</h2>
          <a href={`mailto:${SITE.email}`} className="email-link display-heading mt-3 block py-2 text-[clamp(1.75rem,5.1vw,4.75rem)]">
            {mailbox}<wbr />@{host}
          </a>
          <div className="mt-6"><CopyEmail /></div>
        </div>
      </section>

      <section aria-labelledby="form-heading" className="site-shell grid gap-10 py-20 md:grid-cols-12 md:gap-8 md:py-32">
        <div className="md:col-span-4">
          <h2 id="form-heading" className="display-heading text-[clamp(2.75rem,5vw,4.5rem)]">Or write it here</h2>
          <ul className="mt-8 flex gap-8 md:mt-12">
            {[["GitHub", SITE.github], ["LinkedIn", SITE.linkedin]].map(([label, url]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-link gap-2">
                  {label} <ArrowUpRight aria-hidden="true" size={16} /><span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-7 md:col-start-6"><ContactForm canSend={canSend} /></div>
      </section>
    </>
  );
}
