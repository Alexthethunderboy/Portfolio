import type { Metadata } from "next";
import type { Project } from "@/data/portfolio";
import { SITE } from "@/data/site";

export function projectMetadata({ id, title, oneLiner, thumbnail }: Project): Metadata {
  const url = `${SITE.url}/projects/${id}`;
  const image = { url: thumbnail ? new URL(thumbnail, SITE.url).href : `${SITE.url}/brand/social/thunderboy-share.png`, alt: title };
  return {
    title,
    description: oneLiner,
    alternates: { canonical: url },
    openGraph: { title, description: oneLiner, url, siteName: SITE.name, type: "article", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title, description: oneLiner, images: [image] },
  };
}
