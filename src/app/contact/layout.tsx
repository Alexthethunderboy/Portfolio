import { Metadata } from 'next';
import { SITE } from '@/data/site';

const description = 'Contact Kelechi Alexander Ugoh about a website, mobile app, brand identity or collaboration.';

export const metadata: Metadata = {
  title: 'Contact',
  description,
  alternates: { canonical: `${SITE.url}/contact` },
  openGraph: {
    title: 'Contact — Kelechi Ugoh (Thunderboy)', description,
    url: `${SITE.url}/contact`, siteName: SITE.name, type: 'website', locale: 'en_GB',
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, width: 1200, height: 630, type: 'image/png', alt: 'Thunderboy — Creative Technologist' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Contact — Kelechi Ugoh (Thunderboy)', description,
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, alt: 'Thunderboy — Creative Technologist' }],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
