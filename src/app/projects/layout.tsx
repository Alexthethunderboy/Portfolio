import { Metadata } from 'next';
import { SITE } from '@/data/site';

const description = 'Websites, mobile apps, brand identities and experiments by creative technologist Kelechi Alexander Ugoh, including The Outback Grill.';

export const metadata: Metadata = {
  title: 'Work',
  description,
  alternates: { canonical: `${SITE.url}/projects` },
  openGraph: {
    title: 'Work — Kelechi Alexander Ugoh (Thunderboy)', description,
    url: `${SITE.url}/projects`, siteName: SITE.name, type: 'website', locale: 'en_GB',
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, width: 1200, height: 630, type: 'image/png', alt: 'Design it. Build it. Keep it safe. Thunderboy, with examples of recent work.' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Work — Kelechi Alexander Ugoh (Thunderboy)', description,
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, alt: 'Design it. Build it. Keep it safe. Thunderboy, with examples of recent work.' }],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
