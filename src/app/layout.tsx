import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CosmicBackground from "@/components/layout/CosmicBackground";
import { SITE } from "@/data/site";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s — Kelechi Ugoh (Thunderboy)",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.founder, url: SITE.url }],
  creator: SITE.founder,
  keywords: [
    "Thunderboy",
    "Kelechi Ugoh",
    "Kelechi Alexander Ugoh",
    "Alex",
    "creative technologist",
    "creative direction",
    "visual identity",
    "front-end engineering",
    "design engineering",
    "digital product",
    "web developer",
    "app developer",
  ],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: `${SITE.url}/brand/social/thunderboy-share.png`,
        width: 1200,
        height: 630,
        alt: "Thunderboy — Creative Technologist. Digital products, visual identity & code.",
        type: "image/png",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, alt: "Thunderboy — Creative Technologist" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.founder,
      alternateName: ["Kelechi Ugoh", "Alex Ugoh", SITE.name],
      url: SITE.url,
      image: `${SITE.url}/assets/profile-pic.webp`,
      description: SITE.description,
      email: `mailto:${SITE.email}`,
      jobTitle: SITE.descriptor,
      knowsAbout: ["Web development", "Mobile app development", "Brand identity", "Interface design", "Application security"],
      worksFor: { "@id": `${SITE.url}/#practice` },
      sameAs: [SITE.github, SITE.linkedin],
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#practice`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/brand/icons/thunderboy-icon-512.png`,
      founder: { "@id": `${SITE.url}/#person` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="atmosphere">
        <CosmicBackground />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <ToastContainer
          position="bottom-right"
          theme="dark"
          toastClassName="!rounded-2xl !border !border-white/[0.15] !bg-carbon !font-body !text-white"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
