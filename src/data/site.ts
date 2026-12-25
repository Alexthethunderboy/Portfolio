// Set NEXT_PUBLIC_SITE_URL when the custom domain is connected.
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://thunderboy.vercel.app";

export const SITE = {
  name: "Thunderboy",
  founder: "Kelechi Alexander Ugoh",
  preferredName: "Alex",
  descriptor: "Creative Technologist",
  title: "Kelechi Alexander Ugoh (Thunderboy) — Creative Technologist",
  description:
    "Kelechi Alexander Ugoh is a creative technologist designing brands and building websites and mobile apps as Thunderboy.",
  location: "Worldwide",
  url,
  email: "alexthegreatdeveloper@gmail.com",
  github: "https://github.com/Alexthethunderboy",
  linkedin: "https://www.linkedin.com/in/thunderboy",
  resume: "/Kelechi_Alexander_Ugoh_Resume.pdf",
} as const;

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
